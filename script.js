document.documentElement.classList.add("js");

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

// 3) things i love: a note that follows the cursor over each photo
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
