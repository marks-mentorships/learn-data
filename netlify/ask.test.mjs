import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { cleanHistory, handle, htmlToText, readLesson } from "./functions/ask.mjs";

const root = path.resolve(import.meta.dirname, "..");
const lesson = "terminal/lessons/stage1/pwd_ls_cd.html";

test("htmlToText keeps the words and drops the tags", () => {
  const { title, text } = htmlToText("<title>Navigate: `pwd`</title><p>Prints where you are &amp; look.</p><script>alert(1)</script>");
  assert.equal(title, "Navigate: `pwd`");
  assert.match(text, /Prints where you are & look/);
  assert.doesNotMatch(text, /alert|script|<p>/);
});

test("readLesson only opens a lesson on this site", async () => {
  const found = await readLesson(lesson, [root]);
  assert.match(found.text, /current directory/);
  assert.equal(await readLesson("../.gitignore", [root]), null);
  assert.equal(await readLesson("terminal/lessons/stage1/../../.gitignore", [root]), null);
  assert.equal(await readLesson("terminal/lessons/stage0/../../index.html", [root]), null);
  assert.equal(await readLesson("/etc/passwd", [root]), null);
  assert.equal(await readLesson("https://example.com", [root]), null);
  assert.equal(await readLesson("terminal/lessons/stage1/missing.html", [root]), null);
});

test("cleanHistory keeps finished turns and drops a dangling question", () => {
  const history = cleanHistory([
    { role: "user", content: " What is pwd? " },
    { role: "assistant", content: "It prints where you are." },
    { role: "user", content: "and ls?" },
    { role: "nope", content: "skip" },
  ]);
  assert.deepEqual(history, [
    { role: "user", content: "What is pwd?" },
    { role: "assistant", content: "It prints where you are." },
  ]);
});

test("a question about a real lesson is sent with that lesson as context", async () => {
  process.env.ANTHROPIC_API_KEY = "test-key";
  let sent;
  try {
    const response = await handle(new Request("http://local/.netlify/functions/ask", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        path: lesson,
        question: "What does pwd do?",
        history: [
          { role: "user", content: "Where am I?" },
          { role: "assistant", content: "Run pwd." },
        ],
      }),
    }), {
      roots: [root],
      fetch: async (_url, opts) => {
        sent = { url: _url, headers: opts.headers, body: JSON.parse(opts.body) };
        return Response.json({ content: [{ type: "text", text: "pwd prints the folder you are in." }] });
      },
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { answer: "pwd prints the folder you are in." });
  } finally {
    delete process.env.ANTHROPIC_API_KEY;
  }

  assert.equal(sent.url, "https://api.anthropic.com/v1/messages");
  assert.equal(sent.headers["x-api-key"], "test-key");
  assert.equal(sent.body.model, "claude-haiku-5-5");
  assert.equal(sent.body.thinking.type, "disabled");
  assert.match(sent.body.system, /current directory/);
  assert.equal(JSON.stringify(sent.body).includes("test-key"), false);
  assert.deepEqual(sent.body.messages.at(-1), { role: "user", content: "What does pwd do?" });
});

test("rejects anything that is not a lesson question", async () => {
  const post = (body) => handle(new Request("http://local/.netlify/functions/ask", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  }), { roots: [root] });

  assert.equal((await handle(new Request("http://local/.netlify/functions/ask"))).status, 405);
  assert.equal((await post("not json")).status, 400);
  assert.equal((await post(JSON.stringify({ path: lesson, question: "" }))).status, 400);
  assert.equal((await post(JSON.stringify({ path: "../.gitignore", question: "hi" }))).status, 404);

  delete process.env.ANTHROPIC_API_KEY;
  const missing = await post(JSON.stringify({ path: lesson, question: "What does pwd do?" }));
  assert.equal(missing.status, 503);
});
