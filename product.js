
const products = [
  {
    id: 1, name: "Fresh Tomatoes", category: "Vegetables",
    price: 35, unit: "500 g", tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2, name: "Green Broccoli", category: "Vegetables",
    price: 65, unit: "1 piece", tag: "Fresh pick",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3, name: "Organic Carrots", category: "Vegetables",
    price: 40, unit: "500 g", tag: "Popular",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4, name: "Fresh Spinach", category: "Vegetables",
    price: 25, unit: "1 bunch", tag: "Farm fresh",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5, name: "Red Apples", category: "Fruits",
    price: 120, unit: "1 kg", tag: "Sweet & crisp",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6, name: "Fresh Oranges", category: "Fruits",
    price: 80, unit: "1 kg", tag: "Vitamin C",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7, name: "Ripe Bananas", category: "Fruits",
    price: 50, unit: "1 dozen", tag: "Everyday pick",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8, name: "Fresh Strawberries", category: "Fruits",
    price: 150, unit: "250 g", tag: "Seasonal",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9, name: "Fresh Milk", category: "Dairy",
    price: 32, unit: "500 ml", tag: "Daily essential",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10, name: "Farm Fresh Eggs", category: "Dairy",
    price: 75, unit: "6 pieces", tag: "Protein rich",
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11, name: "Wholegrain Oats", category: "Pantry",
    price: 95, unit: "500 g", tag: "Healthy choice",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12, name: "Premium Almonds", category: "Pantry",
    price: 180, unit: "250 g", tag: "Customer favorite",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=600&q=80"
  }
];

const $ = (selector) => document.querySelector(selector);

const productGrid = $("#productGrid");
const searchInput = $("#searchInput");
const filterList = $("#filterList");
const emptyState = $("#emptyState");
const cartDrawer = $("#cartDrawer");
const drawerBackdrop = $("#drawerBackdrop");
const cartItems = $("#cartItems");
const cartCount = $("#cartCount");
const cartSubtotal = $("#cartSubtotal");

let activeCategory = "All";
let searchTerm = "";
let toastTimer;

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Render product cards
function renderProducts() {
  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filtered.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 45}ms">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-unit">${product.unit}</div>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>
          <button
            class="add-button"
            data-add="${product.id}"
            aria-label="Add ${product.name} to cart"
            title="Add to cart"
          >+</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
}

// Search products
searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

// Category filters
filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  filterList.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn === button);
  });

  renderProducts();
});

// Category cards
document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterList.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.category === activeCategory
      );
    });

    searchTerm = "";
    searchInput.value = "";
    renderProducts();

    $("#products").scrollIntoView({ behavior: "smooth" });
  });
});

// Cart data
let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("freshmart-cart") || "[]");

  if (Array.isArray(savedCart)) {
    cart = savedCart
      .filter(item =>
        products.some(product => product.id === item.id) &&
        Number.isInteger(item.qty) &&
        item.qty > 0 &&
        item.qty <= 99
      )
      .map(item => ({ id: item.id, qty: item.qty }));
  }
} catch {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem("freshmart-cart", JSON.stringify(cart));
  } catch {
    // The cart still works for the current page session.
  }
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

function getCartQuantity() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    if (existing.qty >= 99) {
      showToast("Maximum quantity reached.");
      return;
    }
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  renderCart();

  const product = getProduct(id);
  showToast(`${product.name} added to your cart!`);
}

function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  const newQty = item.qty + change;

  if (newQty > 99) {
    showToast("Maximum quantity reached.");
    return;
  }

  if (newQty <= 0) {
    removeFromCart(id);
    return;
  }

  item.qty = newQty;
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast("Item removed from cart.");
}

// Event delegation for product buttons
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  addToCart(Number(button.dataset.add));
});

// Render shopping cart
function renderCart() {
  cartCount.textContent = getCartQuantity();
  cartSubtotal.textContent = money(getCartTotal());

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <strong>Your basket is waiting!</strong>
        <p>Add some fresh favorites to get started.</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <div class="cart-product-name">${product.name}</div>
          <div class="cart-product-price">${money(product.price)}</div>
          <div class="quantity-control">
            <button data-change="-1" data-id="${product.id}"
              aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button data-change="1" data-id="${product.id}"
              aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-button" data-remove="${product.id}">
            Remove
          </button>
        </div>
        <div class="cart-line-total">${money(product.price * item.qty)}</div>
      </div>
    `;
  }).join("");
}

// Cart item controls
cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-change]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    changeQuantity(
      Number(quantityButton.dataset.id),
      Number(quantityButton.dataset.change)
    );
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }
});

// Open and close cart
function openCart() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
  $("#closeCart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
  $("#openCart").focus();
}

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#continueShopping").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) {
    closeCart();
  }
});

// Toast notification
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Mobile navigation
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Search icon
$("#searchFocus").addEventListener("click", () => {
  $("#products").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => searchInput.focus(), 450);
});

// Demo checkout: no real payment is processed
$("#checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty. Add products first.");
    return;
  }

  showToast("Demo checkout only. Connect a backend to place orders.");
});

// Demo newsletter form
$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();
  if (!email) return;

  showToast("Thanks for subscribing! Demo form only.");
  event.target.reset();
});

// Footer year
$("#year").textContent = new Date().getFullYear();

// Reveal sections when they enter the viewport
const revealTargets = document.querySelectorAll(
  ".benefit, .category-card, .section-heading, .why-grid article, .newsletter"
);

revealTargets.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("visible"));
}

// Initial page setup
renderProducts();
renderCart();
