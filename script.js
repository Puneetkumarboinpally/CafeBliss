/* =============================================
   HAMBURGER MENU
   ============================================= */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when a nav link is clicked
document.querySelectorAll(".nav-links").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

/* =============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================= */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.classList.add("active-link");
        }
      });
    }
  });
}, { root: null, rootMargin: "-40% 0px -55% 0px", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

/* =============================================
   CTA BUTTON — "View Menu" in hero
   ============================================= */
const heroBtn = document.querySelector("#hero .cta-btn");
if (heroBtn) {
  heroBtn.addEventListener("click", () => {
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
  });
}

/* =============================================
   MENU TABS
   ============================================= */
const menuData = {
  Coffee: {
    cols: [
      {
        heading: "Coffee Menu",
        items: [
          { name: "Americano", price: "$3.90" },
          { name: "Flat White", price: "$5.65" },
          { name: "Cold Brew", price: "$6.99" },
        ],
      },
      {
        heading: "Specialty Drinks",
        items: [
          { name: "Vanilla Latte", price: "$6.50" },
          { name: "Caramel Macchiato", price: "$6.85" },
          { name: "Hazelnut Mocha", price: "$6.99" },
        ],
      },
      {
        heading: "Espresso Bar",
        items: [
          { name: "Espresso Shot", price: "$2.50" },
          { name: "Lungo", price: "$3.65" },
          { name: "Ristretto", price: "$2.35" },
        ],
      },
    ],
  },
  Dessert: {
    cols: [
      {
        heading: "Cakes & Slices",
        items: [
          { name: "Carrot Cake", price: "$5.50" },
          { name: "Lemon Drizzle", price: "$4.95" },
          { name: "Chocolate Fudge", price: "$5.75" },
        ],
      },
      {
        heading: "Pastries",
        items: [
          { name: "Almond Croissant", price: "$4.25" },
          { name: "Pain au Chocolat", price: "$3.95" },
          { name: "Cinnamon Roll", price: "$4.50" },
        ],
      },
      {
        heading: "Sweet Treats",
        items: [
          { name: "Tiramisu", price: "$6.50" },
          { name: "Brownie", price: "$3.75" },
          { name: "Cheesecake Slice", price: "$5.95" },
        ],
      },
    ],
  },
  Snacks: {
    cols: [
      {
        heading: "Toasties",
        items: [
          { name: "Ham & Cheese", price: "$7.50" },
          { name: "Brie & Cranberry", price: "$8.25" },
          { name: "Classic BLT", price: "$7.95" },
        ],
      },
      {
        heading: "Light Bites",
        items: [
          { name: "Avocado Toast", price: "$9.50" },
          { name: "Smoked Salmon Bagel", price: "$10.75" },
          { name: "Granola & Yogurt", price: "$6.95" },
        ],
      },
      {
        heading: "Sides",
        items: [
          { name: "Seasonal Fruit Cup", price: "$4.50" },
          { name: "Mixed Nuts", price: "$3.25" },
          { name: "Sourdough & Butter", price: "$3.50" },
        ],
      },
    ],
  },
};

function renderMenuGrid(category) {
  const grid = document.querySelector(".menu-grid");
  if (!grid) return;
  const { cols } = menuData[category];
  grid.innerHTML = cols.map((col) => `
    <div class="menu-col">
      <h3>${col.heading}</h3>
      ${col.items.map((item) => `
        <div class="menu-item">
          <span class="menu-item-name">${item.name}</span>
          <span class="price">${item.price}</span>
        </div>`).join("")}
    </div>`).join("");
}

const tabs = document.querySelectorAll(".tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenuGrid(tab.textContent.trim());
  });
});

if (tabs.length) {
  tabs[0].classList.add("active");
  renderMenuGrid(tabs[0].textContent.trim());
}

/* =============================================
   CONTACT FORM VALIDATION
   ============================================= */
const form = document.getElementById("contact-form");
if (form) {
  const fields = [
    { id: "first-name", errId: "err-first-name" },
    { id: "last-name", errId: "err-last-name" },
    { id: "email", errId: "err-email" },
    { id: "topic", errId: "err-topic" },
    { id: "message", errId: "err-message" },
  ];

  function validateField(fieldId, errId) {
    const el = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    let valid = fieldId === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())
      : el.value.trim() !== "";
    el.classList.toggle("error", !valid);
    err.classList.toggle("visible", !valid);
    return valid;
  }

  fields.forEach(({ id, errId }) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("blur", () => validateField(id, errId));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = fields.every(({ id, errId }) => validateField(id, errId));
    if (allValid) {
      form.reset();
      fields.forEach(({ id }) => document.getElementById(id)?.classList.remove("error"));
      const success = document.getElementById("form-success");
      success.classList.add("visible");
      setTimeout(() => success.classList.remove("visible"), 5000);
    }
  });
}
