function lessonPath() {
  const parts = location.pathname.split("/").filter(Boolean);
  const start = parts.findIndex((part) => part === "terminal" || part === "dbt" || part === "airflow");
  if (start < 0 || parts[start + 1] !== "lessons") return "";
  const rel = parts.slice(start).join("/");
  return rel.endsWith(".html") ? rel : `${rel}.html`;
}

const path = lessonPath();
if (path) {
  const ask = document.createElement("div");
  ask.className = "ask";
  ask.innerHTML = `
    <div class="ask-panel">
      <div class="ask-grip" title="Drag to resize" aria-hidden="true"></div>
      <div class="ask-head">
        <p class="ask-title">Ask about this page</p>
        <div class="ask-tools">
          <button type="button" class="ask-size">Expand</button>
          <button type="button" class="ask-hide">Hide</button>
        </div>
      </div>
      <div class="ask-log"></div>
      <form>
        <label class="ask-label" for="ask-q">Your question</label>
        <textarea id="ask-q" maxlength="600" rows="2" required></textarea>
        <button type="submit">Ask</button>
      </form>
    </div>
    <button type="button" class="ask-show" hidden>Ask</button>
  `;
  document.body.appendChild(ask);

  const panel = ask.querySelector(".ask-panel");
  const show = ask.querySelector(".ask-show");
  const log = ask.querySelector(".ask-log");
  const form = ask.querySelector("form");
  const field = ask.querySelector("#ask-q");
  const submit = ask.querySelector("button[type=submit]");
  let history = [];
  let busy = false;

  function setOpen(open) {
    panel.hidden = !open;
    show.hidden = open;
    if (open) field.focus();
  }

  ask.querySelector(".ask-hide").addEventListener("click", () => setOpen(false));
  show.addEventListener("click", () => setOpen(true));

  const SIZE_KEY = "ask-size";
  const MIN_W = 260;
  const MIN_H = 220;
  const sizeButton = ask.querySelector(".ask-size");
  const grip = ask.querySelector(".ask-grip");

  function maxW() { return window.innerWidth - 32; }
  function maxH() { return window.innerHeight - 32; }
  function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }

  function applySize(size, save = true) {
    if (!size) {
      ask.style.width = "";
      panel.style.height = "";
      ask.classList.remove("ask-sized");
      sizeButton.textContent = "Expand";
      if (save) localStorage.removeItem(SIZE_KEY);
      return;
    }
    const width = clamp(size.width, MIN_W, maxW());
    const height = clamp(size.height, MIN_H, maxH());
    ask.style.width = `${width}px`;
    panel.style.height = `${height}px`;
    ask.classList.add("ask-sized");
    sizeButton.textContent = "Restore";
    if (save) localStorage.setItem(SIZE_KEY, JSON.stringify({ width, height }));
  }

  try {
    const saved = JSON.parse(localStorage.getItem(SIZE_KEY) || "null");
    if (saved && Number.isFinite(saved.width) && Number.isFinite(saved.height)) applySize(saved, false);
  } catch {}

  sizeButton.addEventListener("click", () => {
    if (ask.classList.contains("ask-sized")) applySize(null);
    else applySize({ width: Math.min(560, maxW()), height: Math.round(maxH() * 0.75) });
  });

  grip.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    try { grip.setPointerCapture(event.pointerId); } catch {}
    const rect = panel.getBoundingClientRect();
    const start = { x: event.clientX, y: event.clientY, width: rect.width, height: rect.height };
    const move = (e) => applySize({
      width: start.width + (start.x - e.clientX),
      height: start.height + (start.y - e.clientY),
    }, false);
    const stop = (e) => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", stop);
      grip.removeEventListener("pointercancel", stop);
      const r = panel.getBoundingClientRect();
      applySize({ width: r.width, height: r.height });
      try { grip.releasePointerCapture(e.pointerId); } catch {}
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", stop);
    grip.addEventListener("pointercancel", stop);
  });

  window.addEventListener("resize", () => {
    if (!ask.classList.contains("ask-sized")) return;
    const r = panel.getBoundingClientRect();
    applySize({ width: r.width, height: r.height }, false);
  });

  function addLine(className, who, text) {
    const block = document.createElement("p");
    block.className = className;
    if (who) {
      const label = document.createElement("span");
      label.className = "ask-who";
      label.textContent = who;
      block.appendChild(label);
    }
    block.appendChild(document.createTextNode(text));
    log.hidden = false;
    log.appendChild(block);
    log.scrollTop = log.scrollHeight;
    return block;
  }

  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const question = field.value.trim();
    if (!question) return;
    busy = true;
    submit.disabled = true;
    submit.textContent = "Asking…";
    field.value = "";
    addLine("ask-msg user", "You", question);
    const pending = addLine("ask-msg", "Tutor", "Thinking…");

    let answer;
    try {
      const response = await fetch("/.netlify/functions/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ path, question, history }),
      });
      const data = await response.json().catch(() => ({}));
      answer = data.answer || data.error || "Claude did not answer. Try again in a moment.";
      if (response.ok && data.answer) {
        history.push({ role: "user", content: question }, { role: "assistant", content: data.answer });
        history = history.slice(-6);
      } else {
        pending.classList.add("ask-error");
      }
    } catch {
      answer = "The tutor runs on the Netlify site.";
      pending.classList.add("ask-error");
    }

    pending.lastChild.textContent = answer;
    busy = false;
    submit.disabled = false;
    submit.textContent = "Ask";
    field.focus();
  });
}
