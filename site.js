// ONE place for your WhatsApp number: country code + number, no "+".
const WA = "2348000000000"; // REPLACE
const MSG = {
  finishing: "Hello Adebanjo, I visited your website and need a finishing quote.",
  dev: "Hello Adebanjo, I'd like a demo of a WhatsApp agent for my business."
};
// 1. Point every .wa-link at WhatsApp with a pre-filled message.
document.querySelectorAll("a.wa-link").forEach(a => {
  a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(MSG[a.dataset.msg] || MSG.finishing);
});
// 2. Hide links still set to "#" so visitors never hit a dead button.
document.querySelectorAll('a[href="#"]').forEach(a => { a.style.display = "none"; });
// 3. Add ?preview to the URL to reveal sections still marked data-preview.
if (location.search.includes("preview")) document.querySelectorAll("[data-preview]").forEach(e => { e.hidden = false; });
// 4. Report CTA clicks to whichever analytics snippet is installed.
document.addEventListener("click", e => {
  const a = e.target.closest("[data-track]"); if (!a) return;
  const cta = a.dataset.track;
  (window.dataLayer = window.dataLayer || []).push({ event: "cta_click", cta });
  if (window.plausible) plausible("cta_click", { props: { cta } });
});
// Transparent nav over the hero, solid once the page scrolls.
const nav = document.querySelector(".nav");
if (nav) { const t = () => nav.classList.toggle("top", scrollY < 40); t(); addEventListener("scroll", t, { passive: true }); }
// Finishing hero: thumbnails swap the background photo.
const hi = document.getElementById("heroImg");
document.querySelectorAll(".thumbs button").forEach(b => b.addEventListener("click", () => {
  if (!hi) return;
  document.querySelectorAll(".thumbs button").forEach(x => x.classList.remove("on")); b.classList.add("on");
  hi.style.opacity = 0; setTimeout(() => { hi.src = b.dataset.src; hi.style.opacity = 1; }, 250);
}));
