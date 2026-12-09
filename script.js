"use strict";

const products = [
  {
    id: "linen-cushion",
    name: "Linen cushion cover",
    detail: "Washed flax · Oat",
    price: 38,
    category: "Home",
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=720&q=75",
    alt: "Textured neutral linen cushion on a sofa"
  },
  {
    id: "stoneware-mug",
    name: "Sunday stoneware mug",
    detail: "Hand-finished · Sand",
    price: 26,
    category: "Home",
    badge: "Made by hand",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=720&q=75",
    alt: "Handmade ceramic mug in a warm neutral glaze"
  },
  {
    id: "market-tote",
    name: "The market tote",
    detail: "Organic cotton · Moss",
    price: 32,
    category: "Accessories",
    badge: "",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=720&q=75",
    alt: "Everyday canvas tote bag"
  },
  {
    id: "wool-throw",
    name: "Cloud-soft throw",
    detail: "Recycled wool · Clay",
    price: 86,
    category: "Home",
    badge: "A little luxury",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=720&q=75",
    alt: "Cozy throw blanket draped over an armchair"
  },
  {
    id: "everyday-candle",
    name: "Slow Sunday candle",
    detail: "Soy wax · Cedar & fig",
    price: 29,
    category: "Home",
    badge: "",
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=720&q=75",
    alt: "Minimal candle in a glass jar"
  },
  {
    id: "hair-scrunchies",
    name: "Silk hair ties, set of 3",
    detail: "Deadstock silk · Mix",
    price: 24,
    category: "Accessories",
    badge: "Little lovely",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=720&q=75",
    alt: "A selection of soft-toned beauty accessories"
  }
];

const cart = new Map();
const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const categoryButtons = [...document.querySelectorAll(".category-button")];
const sortSelect = document.querySelector("#sort-products");
const overlay = document.querySelector("#cart-overlay");
const cartItems = document.querySelector("#cart-items");
const toast = document.querySelector("#toast");
let selectedCategory = "All";
let toastTimer;
let returnFocus;

const formatPrice = (amount) => `$${amount.toFixed(2)}`;

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (sortSelect.value === "price-low") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visibleProducts.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "name") visibleProducts.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async" width="720" height="790" />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">Add to bag — ${formatPrice(product.price)}</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.detail}</p></div>
        <span class="product-price">${formatPrice(product.price)}</span>
      </div>
    </article>
  `).join("");
  document.querySelector("#empty-state").hidden = visibleProducts.length !== 0;
}

function announce(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = count;
  });

  document.querySelector("#cart-empty").hidden = entries.length !== 0;
  document.querySelector("#cart-footer").hidden = entries.length === 0;
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `
      <article class="cart-row">
        <img src="${product.image}" alt="" loading="lazy" width="80" height="90" />
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
          <div class="quantity-control" aria-label="Quantity of ${product.name}">
            <button type="button" data-quantity="${id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
            <span>${quantity}</span>
            <button type="button" data-quantity="${id}" data-change="1" aria-label="Add one ${product.name}">+</button>
          </div>
        </div>
        <span class="cart-row-price">${formatPrice(product.price * quantity)}</span>
      </article>
    `;
  }).join("");

  const subtotal = entries.reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);
  document.querySelector("#cart-subtotal").textContent = formatPrice(subtotal);
}

function openCart() {
  returnFocus = document.activeElement;
  overlay.hidden = false;
  document.body.classList.add("cart-open");
  overlay.querySelector(".close-cart").focus();
}

function closeCart() {
  overlay.hidden = true;
  document.body.classList.remove("cart-open");
  if (returnFocus instanceof HTMLElement) returnFocus.focus();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = button.dataset.add;
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  announce(`${products.find((product) => product.id === id).name} added to your bag.`);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;
  const id = button.dataset.quantity;
  const nextQuantity = (cart.get(id) || 0) + Number(button.dataset.change);
  if (nextQuantity <= 0) cart.delete(id);
  else cart.set(id, nextQuantity);
  renderCart();
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((categoryButton) => {
      const isActive = categoryButton === button;
      categoryButton.classList.toggle("active", isActive);
      categoryButton.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const categoryButton = categoryButtons.find((button) => button.dataset.category === link.dataset.navCategory);
    categoryButton?.click();
    document.querySelector(".primary-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector(".cart-trigger").addEventListener("click", openCart);
document.querySelectorAll(".close-cart, .overlay-backdrop, .continue-shopping").forEach((button) => {
  button.addEventListener("click", closeCart);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !overlay.hidden) closeCart();
});

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  document.querySelector(".primary-nav").classList.toggle("open", !isExpanded);
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get("email");
  document.querySelector("#form-message").textContent = `You're on the list — see you in your inbox, ${email}!`;
  event.currentTarget.reset();
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  announce("Thanks for stopping by! Checkout is a demo and no payment was taken.");
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderProducts();
renderCart();
