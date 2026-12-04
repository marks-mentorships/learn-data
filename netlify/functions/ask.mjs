import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MODEL = "claude-haiku-5-5";
const LESSON = /^(terminal|dbt|airflow|snowflake|dbt-snowflake|ai-agents)\/lessons\/[a-z0-9][a-z0-9_./-]*\.html$/;
const QUESTION_MAX = 600;
const HISTORY_MAX = 6;
const LESSON_CHARS = 14000;

const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ldquo: "\u201c", rdquo: "\u201d", lsquo: "\u2018", rsquo: "\u2019",
  mdash: "\u2014", ndash: "\u2013", hellip: "\u2026",
};

export function decode(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (all, ent) => {
    if (ent[0] === "#") {
      const hex = ent[1] === "x" || ent[1] === "X";
      const cp = Number.parseInt(ent.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : all;
    }
    return NAMED[ent.toLowerCase()] ?? all;
  });
}

export function htmlToText(html) {
  const title = decode((html.match(/<title>([^<]*)<\/title>/i)?.[1] || "").trim());
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  const text = decode(stripped).replace(/\s+/g, " ").trim().slice(0, LESSON_CHARS);
  return { title, text };
}

export function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  const out = [];
  for (const item of history) {
    if (!item || (item.role !== "user" && item.role !== "assistant")) break;
    if (typeof item.content !== "string") break;
    const content = item.content.trim().slice(0, 2000);
    if (!content) break;
    const expect = out.length % 2 === 0 ? "user" : "assistant";
    if (item.role !== expect) break;
    out.push({ role: item.role, content });
    if (out.length === HISTORY_MAX) break;
  }
  if (out.length && out.at(-1).role === "user") out.pop();
  return out;
}

export function siteRoots() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return [...new Set([
    process.cwd(),
    process.env.LAMBDA_TASK_ROOT,
    path.resolve(here, "../.."),
  ].filter(Boolean))];
}

export async function readLesson(lessonPath, roots = siteRoots()) {
  if (typeof lessonPath !== "string" || lessonPath.length > 200 || !LESSON.test(lessonPath)) return null;
  if (path.normalize(lessonPath) !== lessonPath) return null;
  for (const root of roots) {
    const full = path.resolve(root, lessonPath);
    const rel = path.relative(root, full);
    if (rel.startsWith("..") || path.isAbsolute(rel)) continue;
    let realRoot;
    let realFile;
    try {
      realRoot = await realpath(root);
      realFile = await realpath(full);
    } catch {
      continue;
    }
    if (realFile !== path.resolve(realRoot, lessonPath)) continue;
    const html = await readFile(realFile, "utf8");
    const lesson = htmlToText(html);
    if (!lesson.text) return null;
    return lesson;
  }
  return null;
}

function json(body, status) {
  return Response.json(body, { status });
}

export async function handle(request, deps = {}) {
  if (request.method !== "POST") return json({ error: "Send a question with POST." }, 405);

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "That question was not readable." }, 400);
  }

  const question = typeof payload.question === "string" ? payload.question.trim() : "";
  if (!question || question.length > QUESTION_MAX) {
    return json({ error: `Ask in ${QUESTION_MAX} characters or fewer.` }, 400);
  }

  const lesson = await readLesson(payload.path, deps.roots || siteRoots());
  if (!lesson) return json({ error: "That lesson is not on this site." }, 404);

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json({ error: "The tutor is not set up yet. Add ANTHROPIC_API_KEY on Netlify." }, 503);

  const history = cleanHistory(payload.history);
  const system = [
    "You are the tutor for one lesson on Learn Data, a free course. The learner is asking about this lesson.",
    "Answer from the lesson. Use plain words, short paragraphs, and the same commands and names the lesson uses.",
    "Help them understand what to do and why. Do not hand them a finished solution they could paste in and pass.",
    "If the question is outside this lesson, say you can only talk about this lesson.",
    "",
    lesson.title ? `Lesson: ${lesson.title}` : "Lesson:",
    lesson.text,
  ].join("\n");

  const ask = deps.fetch || fetch;
  let response;
  try {
    response = await ask("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 800,
        thinking: { type: "disabled" },
        output_config: { effort: "low" },
        system,
        messages: [...history, { role: "user", content: question }],
      }),
    });
  } catch {
    return json({ error: "Claude did not answer. Try again in a moment." }, 502);
  }

  if (!response.ok) return json({ error: "Claude did not answer. Try again in a moment." }, 502);

  let data;
  try {
    data = await response.json();
  } catch {
    return json({ error: "Claude did not answer. Try again in a moment." }, 502);
  }

  const answer = (data.content || [])
    .filter((block) => block.type === "text" && block.text)
    .map((block) => block.text)
    .join("\n")
    .trim();
  if (!answer) return json({ error: "Claude did not answer. Try again in a moment." }, 502);
  return json({ answer }, 200);
}

export default function ask(request) {
  return handle(request);
}
