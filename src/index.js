const KEY = "pg_config";

// Paste your full index.html code between the backticks below.
// (If you have any backticks ` or ${ inside your HTML, replace them with \` or \${ )
const HTML_PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SaiBhumi PG — Bopal, Ahmedabad</title>
  <style>
    :root { --pg-custom-size: 100%; --bg: #0f1115; --card: #181c24; --text: #f3f5f8; --muted: #a7b0c0; --accent: #38bdf8; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
    main.container { width: min(var(--pg-custom-size), 1120px); margin: 24px auto; padding: 0 16px; }
    .topbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px; }
    .card { background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 18px; }
    .meta { color: var(--muted); margin: 6px 0 14px; }
    .price { font-size: 1.35rem; font-weight: 700; color: var(--accent); }
    .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 10px; }
    button, input, select { border-radius: 8px; border: 1px solid rgba(255,255,255,0.16); background: #222834; color: var(--text); padding: 8px 12px; font: inherit; }
    button { cursor: pointer; }
    .drawer { position: fixed; top: 0; right: 0; width: min(360px, 100vw); height: 100vh; background: #141820; border-left: 1px solid rgba(255,255,255,0.14); padding: 18px; overflow: auto; z-index: 50; }
    .drawer[hidden] { display: none; }
    .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
    .status { font-size: 0.9rem; color: var(--muted); margin-top: 8px; }
  </style>
</head>
<body>
  <main class="container">
    <div class="topbar">
      <div>
        <h1 id="view-title" style="margin:0;">SaiBhumi PG</h1>
        <div class="meta"><span id="view-area">Bopal, Ahmedabad</span> • <span id="view-sharing">Double sharing</span></div>
      </div>
    </div>
    <section class="card">
      <div class="price" id="view-price">₹8,500 / month</div>
      <div class="meta">Size: <span id="view-size">100%</span></div>
    </section>
  </main>

  <aside id="custom-drawer" class="drawer" hidden>
    <div class="row" style="justify-content:space-between;margin-top:0;">
      <h2 style="margin:0;font-size:1.15rem;">Customize Site</h2>
      <button id="btn-close-drawer" type="button">Close</button>
    </div>
    <div class="field"><label for="in-title">Title</label><input id="in-title" type="text" value="SaiBhumi PG" /></div>
    <div class="field"><label for="in-area">Area</label><input id="in-area" type="text" value="Bopal, Ahmedabad" /></div>
    <div class="field"><label for="in-price">Price</label><input id="in-price" type="text" value="₹8,500 / month" /></div>
    <div class="field">
      <label for="in-sharing">Sharing</label>
      <select id="in-sharing">
        <option value="Single sharing">Single sharing</option>
        <option value="Double sharing" selected>Double sharing</option>
        <option value="Triple sharing">Triple sharing</option>
        <option value="Four sharing">Four sharing</option>
      </select>
    </div>
    <div class="field"><label for="in-size">Custom Size (e.g. 90% or 820px)</label><input id="in-size" type="text" value="100%" /></div>
    <div id="admin-status" class="status"></div>
  </aside>

  <script>
  (() => {
    const REQUIRED_CODE = "1948";
    const API_URL = "/api/config";
    const SESSION_KEY = "sb_admin_code";

    const drawer = document.getElementById("custom-drawer");
    const statusEl = document.getElementById("admin-status");

    let state = { title: "SaiBhumi PG", area: "Bopal, Ahmedabad", price: "₹8,500 / month", sharing: "Double sharing", customSize: "100%" };

    function askCode(actionLabel) {
      const saved = sessionStorage.getItem(SESSION_KEY) || "";
      if (saved === REQUIRED_CODE) return saved;
      const entered = window.prompt("Enter admin code to " + actionLabel + ":");
      if (entered === null) return "";
      if (entered.trim() !== REQUIRED_CODE) {
        alert("Wrong code. Access denied.");
        return "";
      }
      sessionStorage.setItem(SESSION_KEY, entered.trim());
      return entered.trim();
    }

    function render() {
      document.getElementById("view-title").textContent = state.title;
      document.getElementById("view-area").textContent = state.area;
      document.getElementById("view-sharing").textContent = state.sharing;
      document.getElementById("view-price").textContent = state.price;
      document.getElementById("view-size").textContent = state.customSize;
      document.documentElement.style.setProperty("--pg-custom-size", state.customSize || "100%");
      document.getElementById("in-title").value = state.title;
      document.getElementById("in-area").value = state.area;
      document.getElementById("in-price").value = state.price;
      document.getElementById("in-sharing").value = state.sharing;
      document.getElementById("in-size").value = state.customSize;
    }

    function readInputs() {
      state.title = document.getElementById("in-title").value.trim() || "SaiBhumi PG";
      state.area = document.getElementById("in-area").value.trim() || "Bopal, Ahmedabad";
      state.price = document.getElementById("in-price").value.trim();
      state.sharing = document.getElementById("in-sharing").value;
      state.customSize = document.getElementById("in-size").value.trim() || "100%";
    }

    function openCustomSite() {
      if (!askCode("open Custom Site")) return;
      drawer.hidden = false;
    }

    function downloadIndexHtml() {
      if (!askCode("download index.html")) return;
      const clone = document.documentElement.cloneNode(true);
      clone.querySelectorAll("[data-sb-ui]").forEach((el) => el.remove());
      const blob = new Blob(["<!doctype html>\\n" + clone.outerHTML], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "index.html";
      a.click();
      URL.revokeObjectURL(url);
    }

    async function saveGlobally() {
      const code = askCode("Save Globally");
      if (!code) return;
      readInputs();
      if (statusEl) statusEl.textContent = "Saving globally...";
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + code },
        body: JSON.stringify(state)
      });
      if (res.status === 401) {
        sessionStorage.removeItem(SESSION_KEY);
        drawer.hidden = true;
        alert("Rejected by server (401). Wrong code.");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        alert("Save failed: " + (data.error || res.status));
        return;
      }
      state = { ...state, ...data.config };
      render();
      if (statusEl) statusEl.textContent = "Saved globally to SITE_KV.";
      alert("Saved globally! Every phone and browser will now see these changes.");
    }

    document.getElementById("btn-close-drawer").addEventListener("click", () => { drawer.hidden = true; });
    ["in-title", "in-area", "in-price", "in-sharing", "in-size"].forEach((id) => {
      document.getElementById(id).addEventListener("input", () => { readInputs(); render(); });
    });

    function mountButtons() {
      if (document.getElementById("sb-admin-bar")) return;
      const bar = document.createElement("div");
      bar.id = "sb-admin-bar";
      bar.dataset.sbUi = "1";
      bar.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;gap:8px;flex-wrap:wrap;background:#141820;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.18);";
      const makeBtn = (label, handler) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.style.cssText = "padding:7px 11px;border-radius:7px;border:1px solid rgba(255,255,255,0.2);background:#222834;color:#fff;cursor:pointer;font:13px system-ui,sans-serif;";
        b.addEventListener("click", handler);
        return b;
      };
      bar.appendChild(makeBtn("Custom Site", openCustomSite));
      bar.appendChild(makeBtn("Download index.html", downloadIndexHtml));
      bar.appendChild(makeBtn("Save Globally", saveGlobally));
      document.body.appendChild(bar);
    }

    (async () => {
      try {
        const res = await fetch(API_URL, { cache: "no-store" });
        const data = await res.json();
        if (data?.config) { state = { ...state, ...data.config }; render(); }
      } catch {}
    })();

    mountButtons();
    render();
  })();
  </script>
</body>
</html>`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API route: reads and writes SITE_KV
    if (url.pathname === "/api/config") {
      if (!env.SITE_KV) {
        return json({ ok: false, error: "SITE_KV binding is missing" }, 500);
      }

      if (request.method === "GET") {
        const raw = await env.SITE_KV.get(KEY);
        return json({ ok: true, config: raw ? JSON.parse(raw) : null });
      }

      if (request.method === "POST") {
        const auth = request.headers.get("Authorization") || "";
        const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
        if (!env.ADMIN_KEY || token !== env.ADMIN_KEY) {
          return json({ ok: false, error: "Unauthorized" }, 401);
        }

        let body;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "Invalid JSON" }, 400);
        }

        const config = {
          title: String(body.title ?? "SaiBhumi PG").slice(0, 120),
          area: String(body.area ?? "Bopal, Ahmedabad").slice(0, 120),
          price: String(body.price ?? "").slice(0, 60),
          sharing: String(body.sharing ?? "Double sharing").slice(0, 60),
          customSize: String(body.customSize ?? "100%").slice(0, 40),
          updatedAt: new Date().toISOString(),
        };

        await env.SITE_KV.put(KEY, JSON.stringify(config));
        return json({ ok: true, config });
      }

      return json({ ok: false, error: "Method not allowed" }, 405);
    }

    // All other routes serve the website
    return new Response(HTML_PAGE, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};
