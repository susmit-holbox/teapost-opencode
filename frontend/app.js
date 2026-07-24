/* TeaPost storefront logic — Opencode build (playful UI).
 * Live API with an embedded fallback so it runs with no backend. */

const API = "http://localhost:8080/api";

const FALLBACK = [
  { id: "earl-grey", name: "Earl Grey Supreme", category: "Black", price: 12.5, emoji: "🫖", notes: "Bright bergamot over a full-bodied Ceylon base." },
  { id: "sencha", name: "Green Sencha", category: "Green", price: 10.0, emoji: "🍃", notes: "Grassy, fresh and lightly sweet — steamed Japanese leaf." },
  { id: "chamomile", name: "Chamomile Calm", category: "Herbal", price: 9.0, emoji: "🌼", notes: "Caffeine-free flowers with honey and apple notes." },
  { id: "masala-chai", name: "Masala Chai", category: "Black", price: 11.75, emoji: "☕", notes: "Assam spiced with cardamom, ginger and cinnamon." },
  { id: "oolong", name: "Milk Oolong", category: "Oolong", price: 14.25, emoji: "🍵", notes: "Creamy, floral and smooth with a buttery finish." },
  { id: "peppermint", name: "Pure Peppermint", category: "Herbal", price: 8.5, emoji: "🌿", notes: "Cooling single-origin peppermint, naturally caffeine-free." },
  { id: "jasmine", name: "Jasmine Pearls", category: "Green", price: 15.0, emoji: "🤍", notes: "Hand-rolled green tea scented with fresh jasmine blossoms." },
  { id: "rooibos", name: "Vanilla Rooibos", category: "Herbal", price: 9.75, emoji: "🍒", notes: "South African red bush with sweet Madagascan vanilla." }
];

const CART_KEY = "teapost.cart.opencode";
let products = [];
let active = "All";
let cart = load();

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2);
function load() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { return {}; } }
function save() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

async function boot() {
  try {
    const r = await fetch(API + "/products", { signal: AbortSignal.timeout(1500) });
    if (!r.ok) throw 0;
    products = await r.json();
  } catch { products = FALLBACK; }
  renderPills(); renderShelf(); renderCart(); wire();
}

const cats = () => ["All", ...Array.from(new Set(products.map((p) => p.category)))];

function renderPills() {
  $("#pills").innerHTML = cats()
    .map((c) => `<button class="pill" data-pill="${c}" aria-pressed="${c === active}">${c}</button>`).join("");
}

function renderShelf() {
  const list = products.filter((p) => active === "All" || p.category === active);
  $("#shelf").innerHTML = list.map((p) => `
    <article class="toy">
      <div class="toy__emoji">${p.emoji}</div>
      <span class="toy__cat">${p.category}</span>
      <h3 class="toy__name">${p.name}</h3>
      <p class="toy__notes">${p.notes}</p>
      <div class="toy__foot">
        <span class="toy__price">${money(p.price)}</span>
        <button class="toy__add" data-add="${p.id}">Add +</button>
      </div>
    </article>`).join("");
}

function renderCart() {
  const ids = Object.keys(cart);
  const count = ids.reduce((n, id) => n + cart[id], 0);
  let total = 0;
  if (!ids.length) {
    $("#cartBody").innerHTML = `<p class="empty">No teas yet — go grab a few! 🫖</p>`;
  } else {
    $("#cartBody").innerHTML = ids.map((id) => {
      const p = products.find((x) => x.id === id);
      const sum = p.price * cart[id]; total += sum;
      return `<div class="happy-line">
        <span class="happy-line__emoji">${p.emoji}</span>
        <div>
          <div class="happy-line__name">${p.name}</div>
          <div class="happy-line__step"><button data-dec="${id}">−</button><b>${cart[id]}</b><button data-inc="${id}">+</button></div>
        </div>
        <span class="happy-line__sum">${money(sum)}</span>
      </div>`;
    }).join("");
  }
  $("#cartCount").textContent = count;
  $("#cartTotalMini").textContent = money(total);
  $("#checkout").disabled = !ids.length;
}

function add(id) { cart[id] = (cart[id] || 0) + 1; save(); renderCart(); pop(`Yay! ${products.find((p) => p.id === id).name} added 🎉`); }
function inc(id) { cart[id]++; save(); renderCart(); }
function dec(id) { cart[id]--; if (cart[id] <= 0) delete cart[id]; save(); renderCart(); }

let pt;
function pop(m) { const el = $("#pop"); el.textContent = m; el.classList.add("show"); clearTimeout(pt); pt = setTimeout(() => el.classList.remove("show"), 1700); }

async function checkout() {
  const items = Object.keys(cart).map((id) => ({ productId: id, quantity: cart[id] }));
  let total = 0;
  try {
    const r = await fetch(API + "/cart/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(items) });
    total = (await r.json()).total;
  } catch { total = items.reduce((n, i) => n + products.find((p) => p.id === i.productId).price * i.quantity, 0); }
  cart = {}; save(); renderCart();
  $("#cartbar").classList.remove("open");
  pop(`Woohoo! Order placed — ${money(total)} 🥳`);
}

function wire() {
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.dataset.add) add(t.dataset.add);
    else if (t.dataset.inc) inc(t.dataset.inc);
    else if (t.dataset.dec) dec(t.dataset.dec);
    else if (t.dataset.pill) { active = t.dataset.pill; renderPills(); renderShelf(); }
  });
  $("#cartToggle").addEventListener("click", () => $("#cartbar").classList.toggle("open"));
  $("#checkout").addEventListener("click", checkout);
}

boot();
