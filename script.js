/* alann.cloud — VGUI interactions */

const $ = (s, r = document) => r.querySelector(s);

/* ---------- toasts ---------- */
function toast(html) {
  const wrap = $("#toasts");
  if (!wrap) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = html;
  wrap.appendChild(el);
  setTimeout(() => el.classList.add("out"), 2200);
  setTimeout(() => el.remove(), 2550);
}

/* ---------- download ---------- */
const downloadBtn = $("#download-btn");
if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    toast("<b>download</b> started · alann.dll");
  });
}

/* ---------- status bar ---------- */
let secs = 0;
setInterval(() => {
  secs++;
  const m = Math.floor(secs / 60), s = secs % 60;
  const st = $("#status-text");
  if (st) st.textContent = `ready · uptime ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}, 1000);

/* ---------- welcome ---------- */
setTimeout(() => toast("<b>alaNN.cloud</b> · free movement cheat · build 4.2.1"), 400);
