// ---------- Product data (inga unga real watches add pannunga) ----------
const products = [
  { id: 1, name: "Meridian Classic", type: "dress", price: 24999 },
  { id: 2, name: "Meridian Slim Gold", type: "dress", price: 38999 },
  { id: 3, name: "Tidal Diver 300m", type: "sport", price: 32999 },
  { id: 4, name: "Apex Chronograph", type: "sport", price: 41999 },
  { id: 5, name: "Pulse Smart One", type: "smart", price: 19999 },
  { id: 6, name: "Pulse Smart Pro", type: "smart", price: 27999 }
];

let cart = [];

const money = n => "₹" + n.toLocaleString("en-IN");
const $ = id => document.getElementById(id);

// ---------- Live analog clock ----------
function tick() {
  const now = new Date();
  const s = now.getSeconds() + now.getMilliseconds() / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  $("second").style.transform = `rotate(${s * 6}deg)`;
  $("minute").style.transform = `rotate(${m * 6}deg)`;
  $("hour").style.transform = `rotate(${h * 30}deg)`;
  requestAnimationFrame(tick);
}
tick();

// ---------- Product grid + filter ----------
function renderProducts(filter = "all") {
  const list = filter === "all" ? products : products.filter(p => p.type === filter);
  $("grid").innerHTML = list.map(p => `
    <article class="card">
      <div class="face">${p.name.split(" ")[0]}</div>
      <h3>${p.name}</h3>
      <p class="type">${p.type[0].toUpperCase() + p.type.slice(1)}</p>
      <div class="row">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-id="${p.id}">Add to cart</button>
      </div>
    </article>
  `).join("");
}
renderProducts();

$("filters").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  renderProducts(chip.dataset.filter);
});

$("grid").addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if (!btn) return;
  const item = products.find(p => p.id === Number(btn.dataset.id));
  const found = cart.find(c => c.id === item.id);
  found ? found.qty++ : cart.push({ ...item, qty: 1 });
  updateCart();
  btn.textContent = "Added";
  setTimeout(() => (btn.textContent = "Add to cart"), 900);
});

// ---------- Cart ----------
function updateCart() {
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const total = cart.reduce((a, c) => a + c.qty * c.price, 0);
  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
  $("cartList").innerHTML = cart.length
    ? cart.map(c => `
        <li>
          <span>${c.name} × ${c.qty}<br><small>${money(c.price * c.qty)}</small></span>
          <button data-remove="${c.id}">Remove</button>
        </li>`).join("")
    : '<p class="empty">Your cart is empty. Add a watch from the collection.</p>';
}
updateCart();

$("cartList").addEventListener("click", e => {
  const id = e.target.dataset.remove;
  if (!id) return;
  cart = cart.filter(c => c.id !== Number(id));
  updateCart();
});

function toggleCart(open) {
  $("drawer").classList.toggle("open", open);
  $("overlay").classList.toggle("show", open);
  $("drawer").setAttribute("aria-hidden", String(!open));
}
$("cartBtn").onclick = () => toggleCart(true);
$("closeCart").onclick = () => toggleCart(false);
$("overlay").onclick = () => toggleCart(false);
document.addEventListener("keydown", e => e.key === "Escape" && toggleCart(false));

$("checkout").onclick = () => {
  if (!cart.length) return alert("Your cart is empty.");
  alert("Order placed! Total: " + $("cartTotal").textContent);
  cart = [];
  updateCart();
  toggleCart(false);
};

// ---------- Contact form ----------
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  $("formNote").textContent = `Thanks ${$("name").value}, we will reply to ${$("mail").value} soon.`;
  e.target.reset();
});