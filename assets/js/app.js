
/* Minimal cart with localStorage */
const $$ = (sel, ctx=document) => ctx.querySelector(sel);
const $$$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const CART_KEY = "biba.cart.v1";

const Cart = {
  get(){ try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; } },
  set(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); renderCart(); },
  add(item){
    const items = Cart.get();
    const existing = items.find(p => p.id === item.id);
    if(existing){ existing.qty += item.qty || 1; }
    else { items.push({...item, qty: item.qty || 1}); }
    Cart.set(items);
  },
  update(id, qty){
    const items = Cart.get().map(p => p.id===id ? {...p, qty: Math.max(1, qty)} : p);
    Cart.set(items);
  },
  remove(id){ Cart.set(Cart.get().filter(p => p.id !== id)); },
  total(){ return Cart.get().reduce((s,p)=> s + p.price * p.qty, 0); },
  count(){ return Cart.get().reduce((s,p)=> s + p.qty, 0); }
};

function openDrawer(){ $$(".drawer").classList.add("open"); }
function closeDrawer(){ $$(".drawer").classList.remove("open"); }

function renderCart(){
  const list = $$("#cart-list");
  const count = $$(".cart-count");
  const empty = $$("#empty-cart");
  const total = $$("#cart-total");
  if(!list) return;

  const items = Cart.get();
  list.innerHTML = "";
  if(items.length===0){
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }

  items.forEach(p => {
    const row = document.createElement("div");
    row.style.display = "grid";
    row.style.gridTemplateColumns = "64px 1fr auto";
    row.style.gap = "12px";
    row.style.alignItems = "center";
    row.style.marginBottom = "12px";
    row.innerHTML = `
      <img src="${p.image}" alt="${p.title}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--border)">
      <div>
        <div style="font-weight:600">${p.title}</div>
        <div class="input" style="margin-top:6px; grid-template-columns:repeat(3,32px); width:max-content; align-items:center; gap:6px;">
          <button aria-label="Menos" onclick="Cart.update('${p.id}', ${p.qty-1})">-</button>
          <div style="text-align:center">${p.qty}</div>
          <button aria-label="Más" onclick="Cart.update('${p.id}', ${p.qty+1})">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <div>€ ${(p.price * p.qty).toFixed(2)}</div>
        <button class="btn secondary" style="margin-top:8px" onclick="Cart.remove('${p.id}')">Quitar</button>
      </div>
    `;
    list.appendChild(row);
  });

  if(total) total.textContent = "€ " + Cart.total().toFixed(2);
  if(count) count.textContent = Cart.count();
}

window.addEventListener("DOMContentLoaded", () => {
  $$$(".js-cart-open").forEach(b => b.addEventListener("click", openDrawer));
  $$$(".js-cart-close").forEach(b => b.addEventListener("click", closeDrawer));
  renderCart();

  // Wire product 'add to cart' buttons
  $$$("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const data = JSON.parse(btn.dataset.add);
      Cart.add(data);
      openDrawer();
    });
  });
});
