const ICONS = {
  facebook: '<path d="M14 9h3V5h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.3.2-.5.5-.5z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/>',
  tiktok: '<path d="M16 3c.4 2.3 1.8 3.8 4 4v3.2c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3z"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[k]}</svg>`;
const waLink = (text = "") => `https://wa.me/${SITE.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const socials = () => `
  <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
  <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>
  <a href="${SITE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon("tiktok")}</a>
  <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>`;

function renderHeader() {
  const page = document.body.dataset.page;
  const link = (href, label, key) => `<a href="${href}" class="${page === key ? "active" : ""}">${label}</a>`;
  document.getElementById("header").innerHTML = `
    <div class="container nav">
      <a href="index.html" class="logo"><img src="${SITE.logo}" alt="Logo Hyundai Adisucipto Yogyakarta"></a>
      <button class="menu-toggle" aria-label="Buka menu">☰</button>
      <nav class="menu">${link("index.html", "Home", "home")}${link("product.html", "Product", "product")}${link("about.html", "About", "about")}</nav>
      <div class="socials">${socials()}</div>
    </div>`;
  document.querySelector(".menu-toggle").addEventListener("click", () => document.querySelector(".menu").classList.toggle("open"));
}

function renderContact() {
  const el = document.getElementById("contact");
  if (!el) return;
  el.innerHTML = `
    <div class="container contact-grid reveal">
      <div>
        <h2 class="gold">Contact</h2>
        <div class="socials big">${socials()}</div>
        <p>Reach us anytime for support or inquiries</p>
        <p><strong>Email</strong><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
        <p><strong>Phone</strong><br><a href="tel:${SITE.phone}">${SITE.phone}</a></p>
      </div>
      <form id="contactForm" class="card form">
        <label>Name<input name="name" placeholder="Your Full Name" required></label>
        <label>Email<input name="email" type="email" required></label>
        <label>Message<textarea name="message" rows="4" required></textarea></label>
        <button class="btn btn-gold" type="submit">Send Message</button>
      </form>
    </div>`;
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `Halo, saya ${f.get("name")} (${f.get("email")}).\n${f.get("message")}`;
    window.open(waLink(text), "_blank");
  });
}

function renderFooter() {
  document.getElementById("footer").innerHTML = `
    <div class="container footer"><div class="socials">${socials()}</div><p>© 2025. All rights reserved.</p></div>`;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="product reveal">
      <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <a class="btn btn-outline" href="${p.pdf}" target="_blank" rel="noopener">See more</a>
    </article>`).join("");
}

function setupReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader(); renderProducts(); renderContact(); renderFooter();
  document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.wa)));
  setupReveal();
});
