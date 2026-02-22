const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Year
$("#year").textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = $("#menuBtn");
const links = $("#links");

menuBtn.addEventListener("click", () => links.classList.toggle("show"));
document.addEventListener("click", (e) => {
  const inside = links.contains(e.target) || menuBtn.contains(e.target);
  if (!inside) links.classList.remove("show");
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") links.classList.remove("show");
});

// Active nav link on scroll
const sections = ["about","menu","specials","gallery","reserve"].map(id => $("#"+id));
const navAnchors = [...links.querySelectorAll("a")].filter(a => a.getAttribute("href").startsWith("#"));

function onScrollActive() {
  let current = "about";
  for (const sec of sections) {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120) current = sec.id;
  }
  navAnchors.forEach(a => {
    const id = a.getAttribute("href").replace("#","");
    a.style.color = (id === current) ? "var(--text)" : "var(--muted)";
  });
}
window.addEventListener("scroll", onScrollActive);
onScrollActive();

// Menu tabs
const tabs = $$(".tab");
const panels = $$(".menu-panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const id = tab.dataset.tab;
    panels.forEach(p => p.classList.toggle("show", p.id === id));
  });
});

// Cart
const cart = $("#cart");
const cartBtn = $("#cartBtn");
const closeCart = $("#closeCart");
const cartItems = $("#cartItems");
const cartTotal = $("#cartTotal");
const cartCount = $("#cartCount");
const clearBtn = $("#clearBtn");
const checkoutBtn = $("#checkoutBtn");

let items = []; // {name, price}

function money(n){ return `$${n.toFixed(2)}`; }

function renderCart(){
  cartCount.textContent = String(items.length);

  if (items.length === 0){
    cartItems.innerHTML = `<p class="muted">Cart is empty.</p>`;
    cartTotal.textContent = money(0);
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  items.forEach((it, idx) => {
    total += it.price;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div>
        <strong>${it.name}</strong>
        <small>${money(it.price)}</small>
      </div>
      <button aria-label="Remove item">Remove</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      items.splice(idx, 1);
      renderCart();
    });

    cartItems.appendChild(row);
  });

  cartTotal.textContent = money(total);
}

cartBtn.addEventListener("click", () => cart.classList.add("show"));
closeCart.addEventListener("click", () => cart.classList.remove("show"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cart.classList.remove("show"); });

clearBtn.addEventListener("click", () => { items = []; renderCart(); });

checkoutBtn.addEventListener("click", () => {
  if (items.length === 0) return alert("Cart is empty.");
  alert("✅ Demo checkout complete! (No payment processed)");
  items = [];
  renderCart();
  cart.classList.remove("show");
});

// Add to cart buttons
$$(".menu-item").forEach((el) => {
  el.querySelector(".add").addEventListener("click", () => {
    const name = el.dataset.name;
    const price = Number(el.dataset.price);
    items.push({ name, price });
    renderCart();
    cart.classList.add("show");
  });
});

renderCart();

// Reservation form validation
const form = $("#reserveForm");
const rName = $("#rName");
const rPhone = $("#rPhone");
const rDate = $("#rDate");
const rGuests = $("#rGuests");
const rOk = $("#rOk");

const rNameErr = $("#rNameErr");
const rPhoneErr = $("#rPhoneErr");
const rDateErr = $("#rDateErr");
const rGuestsErr = $("#rGuestsErr");

function phoneValid(v){
  // Accepts digits with spaces, dashes, parentheses
  const digits = v.replace(/[^\d]/g, "");
  return digits.length >= 10;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  rOk.textContent = "";

  let ok = true;

  if (rName.value.trim().length < 2){
    rNameErr.textContent = "Please enter your name.";
    ok = false;
  } else rNameErr.textContent = "";

  if (!phoneValid(rPhone.value)){
    rPhoneErr.textContent = "Please enter a valid phone number.";
    ok = false;
  } else rPhoneErr.textContent = "";

  if (!rDate.value){
    rDateErr.textContent = "Please select a date.";
    ok = false;
  } else rDateErr.textContent = "";

  if (!rGuests.value){
    rGuestsErr.textContent = "Please select guests.";
    ok = false;
  } else rGuestsErr.textContent = "";

  if (ok){
    rOk.textContent = "✅ Reservation looks good! (Demo only — not submitted)";
    form.reset();
  }
});