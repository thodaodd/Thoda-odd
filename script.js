// BEFORE LAUNCH: replace these with your real contact details.
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Country code + number, digits only. Example: 919876543210
const INSTAGRAM_URL = "https://www.instagram.com/your-instagram-handle/";

const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const whatsappMain = document.getElementById("whatsappMain");
const instagramLink = document.getElementById("instagramLink");

whatsappMain.href = whatsappUrl("Hi Thoda Odd! I'd love to know more about your products.");
instagramLink.href = INSTAGRAM_URL;

document.querySelectorAll(".enquiry-link").forEach((link) => {
  const product = link.dataset.product;
  link.href = whatsappUrl(`Hi Thoda Odd! I'm interested in the ${product}. Please share more details.`);
  link.target = "_blank";
  link.rel = "noopener";
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
