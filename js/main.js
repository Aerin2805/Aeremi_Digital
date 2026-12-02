/* Shared header, footer, floating buttons, reveal. Add built pages to PAGES. */
const PAGES = [["Home","index.html"],["Templates","templates.html"]];
(function(){
  const root = document.body.dataset.root || "", cur = location.pathname.split("/").pop() || "index.html";
  const logo = `<a class="logo" href="${root}index.html" aria-label="AEREMI DIGITAL home"><img src="${root}assets/logo/logo.png" alt="AEREMI DIGITAL" width="200" height="45"></a>`;
  const links = PAGES.map(([n,h]) => `<a href="${root}${h}"${h===cur?' aria-current="page"':""}>${n}</a>`).join("");
  const HI = "Hi AEREMI DIGITAL! I'd like to create a personalized website for my special occasion.";
  const hdr = document.getElementById("site-header");
  if (hdr) {
    hdr.innerHTML = `<div class="wrap nav">${logo}<nav id="menu" aria-label="Main">${links}<button class="btn btn-primary" data-wa="${HI}">Let's Talk</button></nav><button id="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">☰</button></div>`;
    const b = document.getElementById("burger"), m = document.getElementById("menu");
    b.onclick = () => b.setAttribute("aria-expanded", m.classList.toggle("open"));
    addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 8), {passive:true});
  }
  const ftr = document.getElementById("site-footer");
  if (ftr) ftr.innerHTML = `<div class="wrap foot"><div>${logo}<p class="muted">Personalized mini websites for weddings, birthdays and every occasion worth sharing.</p></div><div><h4>Explore</h4>${links}</div><div><h4>Contact</h4><button class="link" data-wa="${HI}">WhatsApp</button><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><a href="${CONTACT.instagram}" target="_blank" rel="noopener">Instagram</a></div></div><p class="wrap copy">© ${new Date().getFullYear()} AEREMI DIGITAL. All rights reserved.</p>`;
  document.body.insertAdjacentHTML("beforeend", `<button class="fab wa" data-wa="${HI}" title="Chat on WhatsApp" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11 19.9L3 29l6.300-1.900A13 13 0 1 0 16 3zm0 2.400a10.600 10.600 0 1 1-5.500 19.700l-.4-.2-3.700 1.100 1.200-3.600-.3-.4A10.600 10.600 0 0 1 16 5.400zm-4 5.300c-.3 0-.7.100-1 .5-.4.400-1.300 1.200-1.300 3s1.300 3.500 1.500 3.700c.2.300 2.600 4.100 6.400 5.600 3.100 1.200 3.700 1 4.400.9.700-.1 2.200-.9 2.500-1.800.3-.9.300-1.600.2-1.800-.1-.2-.4-.3-.8-.5l-2.300-1.100c-.3-.1-.6-.2-.8.200l-1 1.200c-.2.300-.4.300-.8.100-.4-.2-1.600-.6-3-1.900-1.100-1-1.900-2.300-2.100-2.600-.2-.4 0-.6.200-.8l.6-.7c.2-.2.200-.4.400-.6.100-.3.100-.5 0-.7l-1-2.400c-.2-.6-.5-.6-.8-.6z"/></svg></button><button class="fab top" id="top" aria-label="Back to top" hidden>↑</button>`);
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
