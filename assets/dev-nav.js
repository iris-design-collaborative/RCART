/*
  DEV NAV — for moving between pages while building. Not part of the site.

  To remove it: delete this file and the one line marked "DEV NAV" in
  index.html and play/index.html. If you only delete this file, the
  leftover script tags just fail quietly.

  It lives in a shadow root, so none of its styles touch the page.
*/
(function () {
  // Site root, worked out from where this file lives (assets/dev-nav.js), so links work
  // on a subpath like /RCART/ as well as at a domain root.
  const BASE = new URL("../", document.currentScript ? document.currentScript.src : location.href).pathname;
  if (window.__devNav) return;
  window.__devNav = true;
  if (document.body) build(); else addEventListener("DOMContentLoaded", build);

function build() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const strip = p => p.replace(/\/+$/, "") || "/";
  const links = [
    ["Home", BASE],
    ["Home: How it works", BASE + "#how"],
    ["Play: game list", BASE + "play/"],
    ["Advent calendar", BASE + "advent/"],
  ];

  const host = document.createElement("div");
  host.setAttribute("data-dev-nav", "");
  const root = host.attachShadow({ mode: "open" });
  const open = sessionStorage.getItem("devNavOpen") !== "0";

  root.innerHTML = `
    <style>
      :host{all:initial}
      .wrap{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147483647;display:flex;align-items:center;
        font:600 13px/1.3 ui-sans-serif,system-ui,-apple-system,sans-serif;color:#111}
      .panel{background:#fffbe6;border:2px dashed #b58900;border-left:0;border-radius:0 10px 10px 0;padding:10px;width:190px;
        box-shadow:0 6px 20px rgba(0,0,0,.18);display:flex;flex-direction:column;gap:4px}
      .wrap.closed .panel{display:none}
      .tab{writing-mode:vertical-rl;transform:rotate(180deg);background:#b58900;color:#fff;border:0;border-radius:8px 0 0 8px;
        padding:10px 5px;font:800 11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.12em;cursor:pointer}
      .label{font-size:10px;font-weight:800;letter-spacing:.1em;color:#b58900;text-transform:uppercase;margin:2px 0}
      a,button.act{display:block;text-align:left;color:#111;text-decoration:none;padding:6px 8px;border-radius:6px;
        background:#fff;border:1px solid #eadfb4;font:inherit;cursor:pointer}
      a:hover,button.act:hover{background:#fff3c4}
      a[aria-current]{background:#b58900;color:#fff;border-color:#b58900}
      .hint{font-size:11px;font-weight:500;color:#6b5a1e;margin-top:2px}
    </style>
    <div class="wrap ${open ? "" : "closed"}">
      <div class="panel" role="navigation" aria-label="Dev navigation">
        <div class="label">Dev nav · pages</div>
        ${links.map(([t, h]) => `<a href="${h}"${strip(h.split("#")[0]) === path && !h.includes("#") ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        ${document.querySelector("[data-open-sheet]") || window.giftCollect ? '<div class="label">On this page</div>' : ""}
        ${window.giftCollect ? '<button class="act" data-collect>Test: collect money</button>' : ""}
        ${document.querySelector("[data-open-sheet]") ? '<button class="act" data-sheet>Open the info sheet</button>' : ""}
        <div class="hint">Home has desktop and phone layouts: resize the window or use the pane's Viewport menu. The game list is built for phones.</div>
      </div>
      <button class="tab" aria-expanded="${open}">DEV</button>
    </div>`;

  const wrap = root.querySelector(".wrap");
  root.querySelector(".tab").addEventListener("click", e => {
    const nowOpen = wrap.classList.toggle("closed") === false;
    e.currentTarget.setAttribute("aria-expanded", nowOpen);
    sessionStorage.setItem("devNavOpen", nowOpen ? "1" : "0");
  });
  const sheetBtn = root.querySelector("[data-sheet]");
  if (sheetBtn) sheetBtn.addEventListener("click", () => document.querySelector("[data-open-sheet]").click());
  // Plays the "money collected" animation on /play with a sample milestone amount
  const collectBtn = root.querySelector("[data-collect]");
  const amounts = [0.33, 0.08, 0.72, 0.13, 0.05, 0.20];
  let next = 0;
  if (collectBtn) collectBtn.addEventListener("click", () => window.giftCollect(amounts[next++ % amounts.length]));

  document.body.appendChild(host);
}
})();
/*
  DEV NAV — for moving between pages while building. Not part of the site.

  To remove it: delete this file and the one line marked "DEV NAV" in
  index.html and play/index.html. If you only delete this file, the
  leftover script tags just fail quietly.

  It lives in a shadow root, so none of its styles touch the page.
*/
(function () {
  const BASE = new URL("../", document.currentScript ? document.currentScript.src : location.href).pathname;
  if (window.__devNav) return;
  window.__devNav = true;
  if (document.body) build(); else addEventListener("DOMContentLoaded", build);

function build() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const here = BASE.replace(/\/+$/, "") || "/";
  const links = [
    ["Home", BASE],
    ["Play: game list", BASE + "play/"],
    ["Advent calendar", BASE + "advent/"],
  ];

  const host = document.createElement("div");
  host.setAttribute("data-dev-nav", "");
  const root = host.attachShadow({ mode: "open" });
  const open = sessionStorage.getItem("devNavOpen") !== "0";

  root.innerHTML = `
    <style>
      :host{all:initial}
      .wrap{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147483647;display:flex;align-items:center;
        font:600 13px/1.3 ui-sans-serif,system-ui,-apple-system,sans-serif;color:#111}
      .panel{background:#fffbe6;border:2px dashed #b58900;border-left:0;border-radius:0 10px 10px 0;padding:10px;width:190px;
        box-shadow:0 6px 20px rgba(0,0,0,.18);display:flex;flex-direction:column;gap:4px}
      .wrap.closed .panel{display:none}
      .tab{writing-mode:vertical-rl;transform:rotate(180deg);background:#b58900;color:#fff;border:0;border-radius:8px 0 0 8px;
        padding:10px 5px;font:800 11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.12em;cursor:pointer}
      .label{font-size:10px;font-weight:800;letter-spacing:.1em;color:#b58900;text-transform:uppercase;margin:2px 0}
      a,button.act{display:block;text-align:left;color:#111;text-decoration:none;padding:6px 8px;border-radius:6px;
        background:#fff;border:1px solid #eadfb4;font:inherit;cursor:pointer}
      a:hover,button.act:hover{background:#fff3c4}
      a[aria-current]{background:#b58900;color:#fff;border-color:#b58900}
      .hint{font-size:11px;font-weight:500;color:#6b5a1e;margin-top:2px}
    </style>
    <div class="wrap ${open ? "" : "closed"}">
      <div class="panel" role="navigation" aria-label="Dev navigation">
        <div class="label">Dev nav · pages</div>
        ${links.map(([t, h]) => `<a href="${h}"${path === h.replace(/\/+$/, "") ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        ${document.querySelector("[data-open-sheet]") || window.giftCollect ? '<div class="label">On this page</div>' : ""}
        ${window.giftCollect ? '<button class="act" data-collect>Test: collect money</button>' : ""}
        ${document.querySelector("[data-open-sheet]") ? '<button class="act" data-sheet>Open the info sheet</button>' : ""}
        <div class="hint">Home has desktop and phone layouts: resize the window or use the pane's Viewport menu. The game list is built for phones.</div>
      </div>
      <button class="tab" aria-expanded="${open}">DEV</button>
    </div>`;

  const wrap = root.querySelector(".wrap");
  root.querySelector(".tab").addEventListener("click", e => {
    const nowOpen = wrap.classList.toggle("closed") === false;
    e.currentTarget.setAttribute("aria-expanded", nowOpen);
    sessionStorage.setItem("devNavOpen", nowOpen ? "1" : "0");
  });
  const sheetBtn = root.querySelector("[data-sheet]");
  if (sheetBtn) sheetBtn.addEventListener("click", () => document.querySelector("[data-open-sheet]").click());
  // Plays the "money collected" animation on /play with a sample milestone amount
  const collectBtn = root.querySelector("[data-collect]");
  const amounts = [0.33, 0.08, 0.72, 0.13, 0.05, 0.20];
  let next = 0;
  if (collectBtn) collectBtn.addEventListener("click", () => window.giftCollect(amounts[next++ % amounts.length]));

  document.body.appendChild(host);
}
})();
