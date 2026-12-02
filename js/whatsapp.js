/* WhatsApp helpers: one URL builder, one opener, delegated [data-wa] buttons. */
function waUrl(message){ return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message); }
function openWhatsApp(message){ window.open(waUrl(message), "_blank", "noopener"); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-wa]");
  if (!b) return;
  e.preventDefault();
  openWhatsApp(b.dataset.wa);
});
