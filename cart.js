let cart = JSON.parse(localStorage.getItem("lunaviaCart")) || [];

/* ==========================
   CART COUNT
========================== */
function updateCartCount() {
const el = document.getElementById("cartCount");
if (el) {
el.innerText = cart.reduce((a, b) => a + b.quantity, 0);
}
}

/* ==========================
   SAVE
========================== */
function saveCart() {
localStorage.setItem("lunaviaCart", JSON.stringify(cart));
updateCartCount();
}

/* ==========================
   ADD CART
========================== */
function addToCart(name, price, image) {

let item = cart.find(p => p.name === name);

if (item) {
item.quantity += 1;
} else {
cart.push({ name, price, image, quantity: 1 });
}

saveCart();
renderCart();
}

/* ==========================
   REMOVE CART
========================== */
function removeFromCart(name) {

cart = cart.filter(item => item.name !== name);

saveCart();
renderCart();
}

/* ==========================
   QTY
========================== */
function changeQty(name, type) {

let item = cart.find(p => p.name === name);
if (!item) return;

if (type === "plus") item.quantity++;
if (type === "minus") item.quantity--;

if (item.quantity <= 0) {
removeFromCart(name);
return;
}

saveCart();
renderCart();
}

/* ==========================
   TOTAL
========================== */
function getTotal() {
return cart.reduce((sum, item) =>
sum + item.price * item.quantity, 0);
}

/* ==========================
   RENDER (MAIN FIX)
========================== */
function renderCart() {

const box = document.getElementById("cartItems");
if (!box) return;

box.innerHTML = "";

if (cart.length === 0) {
box.innerHTML = `
<p style="text-align:center;color:#d4af37;">
Cart is empty 🛒
</p>`;
return;
}

cart.forEach(item => {

box.innerHTML += `
<div class="cart-item">

<img src="${item.image}" class="cart-img">

<div class="cart-info">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<div class="qty-box">

<button onclick="changeQty('${item.name}','minus')">-</button>

<span>${item.quantity}</span>

<button onclick="changeQty('${item.name}','plus')">+</button>

</div>

</div>

<button class="remove-btn"
onclick="removeFromCart('${item.name}')">
Remove
</button>

</div>
`;

});

const total = document.getElementById("cartTotal");
if (total) total.innerText = "₹" + getTotal();

}

/* ==========================
   CHECKOUT
========================== */
function checkout() {
window.location.href = "checkout.html";
}

/* INIT */
updateCartCount();
renderCart();