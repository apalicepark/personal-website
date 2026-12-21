document.documentElement.classList.add("js");

// 0) phones: the menu button opens and closes the sidebar links
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("sb-menu");
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "close" : "menu";
  });
}

// 1) fade sections in as they scroll into view
const io = new IntersectionObserver((items) => {
  items.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add("in"); io.unobserve(i.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// 2) "is a ___" line: click to cycle through descriptions
const roleBtn = document.getElementById("role");
if (roleBtn) {
  const roles = ["product manager", "data science student", "gamer", "cafe reviewer on beli", "journaler"];
  let i = 0;
  roleBtn.addEventListener("click", () => {
    i = (i + 1) % roles.length;
    roleBtn.textContent = roles[i] + " ↻";
  });
}

// 3) about: a note that follows the cursor over each photo tile
const tip = document.getElementById("tooltip");
if (tip) {
  const place = (x, y) => {
    const maxX = window.innerWidth - tip.offsetWidth - 12;
    const maxY = window.innerHeight - tip.offsetHeight - 12;
    tip.style.left = Math.min(x + 18, maxX) + "px";
    tip.style.top = Math.min(y + 18, maxY) + "px";
  };
  document.querySelectorAll(".love-pic").forEach((pic) => {
    const show = () => { tip.textContent = pic.dataset.note; tip.hidden = false; };
    pic.addEventListener("mouseenter", show);
    pic.addEventListener("mousemove", (e) => place(e.clientX, e.clientY));
    pic.addEventListener("mouseleave", () => { tip.hidden = true; });
    // taps and keyboard: show the note just inside the photo
    pic.addEventListener("click", (e) => { show(); place(e.clientX, e.clientY); });
    pic.addEventListener("focus", () => {
      show();
      const r = pic.getBoundingClientRect();
      place(r.left, r.bottom - 80);
    });
    pic.addEventListener("blur", () => { tip.hidden = true; });
  });
}

// 4) experiences: mac-style folders that group roles by tag
const row = document.getElementById("folder-row");
if (row) {
  const CATS = ["product", "software", "community"];
  const LABELS = { product: "product", software: "software & data", community: "community" };
  const roles = [...document.querySelectorAll("details.role[data-tags]")];
  const statusEl = document.getElementById("folder-status");
  const defaultStatus = statusEl ? statusEl.textContent : "";
  const label = document.querySelector("#all .section-label h2");
  const defaultLabel = label ? label.textContent : "";
  const has = (r, id) => r.dataset.tags.split(" ").includes(id);
  let active = null;
  const wraps = {};

  const setActive = (id) => {
    active = active === id ? null : id;
    Object.entries(wraps).forEach(([cat, w]) => {
      const on = cat === active;
      w.classList.toggle("on", on);
      w.querySelector(".folder-btn").classList.toggle("on", on);
      w.querySelector(".folder-btn").setAttribute("aria-pressed", on);
    });
    roles.forEach((r) => r.classList.toggle("hide", !!active && !has(r, active)));
    if (label) label.textContent = active ? LABELS[active] : defaultLabel;
    if (!statusEl) return;
    if (active) {
      const n = roles.filter((r) => has(r, active)).length;
      statusEl.textContent = "showing " + n + " " + LABELS[active] + " roles · ";
      const reset = document.createElement("button");
      reset.type = "button";
      reset.textContent = "show all";
      reset.addEventListener("click", () => setActive(active));
      statusEl.appendChild(reset);
    } else {
      statusEl.textContent = defaultStatus;
    }
  };

  const FOLDER_SVG = '<svg class="f-back" width="104" height="82" viewBox="0 0 104 82" aria-hidden="true"><defs><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB0EE"/><stop offset="1" stop-color="#3D93DB"/></linearGradient></defs><path d="M6 4h30c3 0 5 1 7 3l5 5h50c3 0 6 3 6 6v58c0 3-3 6-6 6H6c-3 0-6-3-6-6V10c0-3 3-6 6-6z" fill="url(#fb)"/></svg>';

  CATS.forEach((id) => {
    const members = roles.filter((r) => has(r, id));
    if (!members.length) return;
    const wrap = document.createElement("div");
    wrap.className = "folder-wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "folder-btn";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", LABELS[id] + " folder, " + members.length + " roles");
    btn.innerHTML = '<span class="folder">' + FOLDER_SVG + '<span class="papers"></span><span class="f-front"></span></span>' +
      '<span class="f-name" data-tag="' + id + '"><span class="dot"></span><span class="f-label"></span></span><span class="f-count"></span>';
    btn.querySelector(".f-label").textContent = LABELS[id];
    btn.querySelector(".f-count").textContent = members.length + " items";
    const papers = btn.querySelector(".papers");
    members.slice(0, 4).forEach((m) => {
      const p = document.createElement("span");
      p.className = "paper";
      p.textContent = m.dataset.short;
      papers.appendChild(p);
    });
    btn.addEventListener("click", () => setActive(id));
    const open = document.createElement("span"); open.className = "paren"; open.setAttribute("aria-hidden", "true"); open.textContent = "(";
    const close = document.createElement("span"); close.className = "paren"; close.setAttribute("aria-hidden", "true"); close.textContent = ")";
    wrap.append(open, btn, close);
    row.appendChild(wrap);
    wraps[id] = wrap;
  });
}
