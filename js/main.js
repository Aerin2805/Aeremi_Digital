/* Shared header, footer, floating buttons, reveal. Add built pages to PAGES. */
const PAGES = [["Home","index.html"],["Templates","templates.html"]];
try {
  const savedTheme = localStorage.getItem("aeremi-theme");
  document.documentElement.dataset.theme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
} catch {
  document.documentElement.dataset.theme = "light";
}
(function(){
  const root = document.body.dataset.root || "", cur = location.pathname.split("/").pop() || "index.html";
  const logo = `<a class="logo" href="${root}index.html" aria-label="AEREMI DIGITAL home"><img src="${root}assets/logo/logo.png" alt="AEREMI DIGITAL" width="200" height="45"></a>`;
  const links = PAGES.map(([n,h]) => `<a href="${root}${h}"${h===cur?' aria-current="page"':""}>${n}</a>`).join("");
  const HI = "Hi AEREMI DIGITAL! I'd like to create a personalized website for my special occasion.";
  document.querySelectorAll(".plan .price").forEach(p => p.textContent = PRICE_PLACEHOLDER);
  const hdr = document.getElementById("site-header");
  if (hdr) {
    hdr.innerHTML = `<div class="wrap nav">${logo}<nav id="menu" aria-label="Main"><div class="nav-links">${links}</div><div class="nav-actions"><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode"></button><button class="btn btn-primary" data-wa="${HI}">Start a project <span aria-hidden="true">↗</span></button></div></nav><button id="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">☰</button></div>`;
    const b = document.getElementById("burger"), m = document.getElementById("menu");
    b.onclick = () => b.setAttribute("aria-expanded", m.classList.toggle("open"));
    const themeButton = hdr.querySelector(".theme-toggle");
    const icons = {
      light: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"/></svg>`,
      dark: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>`
    };
    const syncThemeButton = () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      themeButton.innerHTML = icons[current];
      themeButton.setAttribute("aria-label", `Switch to ${next} mode`);
      themeButton.title = `Switch to ${next} mode`;
    };
    syncThemeButton();
    themeButton.onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("aeremi-theme", next); } catch {}
      syncThemeButton();
    };
    addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 8), {passive:true});
  }
  const ftr = document.getElementById("site-footer");
  const emailLink = CONTACT.email && !CONTACT.email.includes("your-domain") ? `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>` : "";
  const instagramLink = CONTACT.instagram && !CONTACT.instagram.includes("your-handle") ? `<a href="${CONTACT.instagram}" target="_blank" rel="noopener">Instagram</a>` : "";
  if (ftr) ftr.innerHTML = `<div class="wrap foot"><div class="foot-brand">${logo}<p>Personalized invitation websites for celebrations worth sharing.</p></div><div class="foot-links"><h2>Explore</h2>${links}</div><div class="foot-contact"><h2>Have an occasion in mind?</h2><p>Tell us what you’re celebrating. We’ll help you find the right design.</p><button class="link" data-wa="${HI}">Start a conversation <span aria-hidden="true">↗</span></button>${emailLink}${instagramLink}</div></div><div class="wrap copy"><span>© ${new Date().getFullYear()} AEREMI DIGITAL</span><span>Made for moments that matter.</span></div>`;
  const whatsappIcon = `<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><path d="M24 3.2C12.3 3.2 2.8 12.6 2.8 24.2c0 3.8 1 7.2 2.8 10.2L3.5 45l10.7-2.8c3 1.7 6.3 2.5 9.8 2.5 11.7 0 21.2-9.4 21.2-21S35.7 3.2 24 3.2Z" fill="#fff"/><path d="M24 6.6c-9.8 0-17.8 7.9-17.8 17.6 0 3.5 1 6.7 2.8 9.4l-1.5 6.1 6.3-1.6c2.9 1.8 6.4 2.9 10.2 2.9 9.8 0 17.8-7.9 17.8-17.6S33.8 6.6 24 6.6Z" fill="#25D366"/><circle cx="17" cy="24" r="2" fill="#fff"/><circle cx="24" cy="24" r="2" fill="#fff"/><circle cx="31" cy="24" r="2" fill="#fff"/></svg>`;
  document.body.insertAdjacentHTML("beforeend", `<button class="fab wa" data-wa="${HI}" title="Chat on WhatsApp" aria-label="Chat on WhatsApp">${whatsappIcon}</button><button class="fab top" id="top" aria-label="Back to top" hidden>↑</button>`);
  const top = document.getElementById("top");
  addEventListener("scroll", () => top.hidden = scrollY < 600, {passive:true});
  top.onclick = () => scrollTo({top:0,behavior:"smooth"});
  document.querySelectorAll("[data-feedback]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    if (!/^https?:/.test(FEEDBACK_FORM_URL)) return alert("Feedback form not configured yet. Set FEEDBACK_FORM_URL in js/config.js.");
    window.open(FEEDBACK_FORM_URL, "_blank", "noopener");
  }));
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.12}) : null;
  window.revealInit = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  revealInit();
})();
