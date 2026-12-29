const API_URL = "http://localhost:3000/api";
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
function saveCart() { sessionStorage.setItem("cart", JSON.stringify(cart)); }
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const el = document.getElementById("cart-count"); if (el) el.innerText = count;
}
function addToCart(product, quantity) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += quantity; else cart.push({ ...product, quantity });
  saveCart(); updateCartCount(); alert("Product added to cart!");
}
async function loadProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error("Could not load products from server.");
    const products = await response.json();
    list.innerHTML = products.map(product => `<div class="col"><div class="product-card"><a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a><h3>${product.name}</h3><p>PKR ${Number(product.price).toLocaleString()}</p><button type="button" class="add-button" data-product-id="${product.id}">ADD TO CART</button></div></div>`).join("");
    list.querySelectorAll(".add-button").forEach(button => button.addEventListener("click", () => {
      const p = products.find(item => item.id === Number(button.dataset.productId)); if (p) addToCart(p, 1);
    }));
  } catch (error) { list.innerHTML = `<p>${error.message} Make sure backend is running.</p>`; }
}
async function loadSingleProduct() {
  const params = new URLSearchParams(location.search), id = params.get("id");
  if (!id || !document.querySelector(".product-page")) return;
  try {
    const response = await fetch(`${API_URL}/products/${id}`); const p = await response.json();
    if (!response.ok) throw new Error(p.message || "Product not found");
    const page = document.querySelector(".product-page");
    page.querySelector(".detail-image").src = p.image; page.querySelector(".detail-image").alt = p.name;
    page.querySelector("h1").innerText = p.name; page.querySelector(".price").innerText = `PKR ${Number(p.price).toLocaleString()}`;
    const button = page.querySelector(".product-button"); button.dataset.productId = p.id;
    button.addEventListener("click", () => { const q = Number(document.getElementById("qty").value); if (!Number.isInteger(q) || q < 1 || q > 10) return alert("Quantity must be between 1 and 10."); addToCart(p, q); });
  } catch (error) { document.querySelector(".product-page").insertAdjacentHTML("afterbegin", `<p>${error.message}</p>`); }
}
function displayCart() {
  const container = document.getElementById("cart-items"); if (!container) return;
  if (!cart.length) container.innerHTML = "<p>Your cart is empty.</p>";
  else container.innerHTML = cart.map(item => `<div class="cart-item"><img src="${item.image}" alt="${item.name}"><div class="cart-details"><h3>${item.name}</h3><p>Price: PKR ${Number(item.price).toLocaleString()}</p><label>Quantity:</label><input type="number" class="cart-quantity" data-product-id="${item.id}" value="${item.quantity}" min="1" max="10"><button class="remove-button" data-remove-id="${item.id}">Remove</button></div><p class="item-total">PKR ${(item.price * item.quantity).toLocaleString()}</p></div>`).join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); const totalEl = document.getElementById("cart-total"); if (totalEl) totalEl.innerText = total.toLocaleString(); updateCartCount();
}
document.addEventListener("change", event => {
  if (event.target.classList.contains("cart-quantity")) { const id = Number(event.target.dataset.productId), q = Number(event.target.value); if (!Number.isInteger(q) || q < 1 || q > 10) { alert("Quantity must be between 1 and 10."); return displayCart(); } const item = cart.find(p => p.id === id); if (item) item.quantity = q; saveCart(); displayCart(); }
});
document.addEventListener("click", event => { if (event.target.classList.contains("remove-button")) { const id = Number(event.target.dataset.removeId); cart = cart.filter(p => p.id !== id); saveCart(); displayCart(); } });
const registerForm = document.getElementById("register-form");
if (registerForm) registerForm.addEventListener("submit", async event => {
  event.preventDefault(); const message = document.getElementById("auth-message");
  try { const response = await fetch(`${API_URL}/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: document.getElementById("name").value.trim(), email: document.getElementById("email").value.trim(), password: document.getElementById("password").value }) }); const data = await response.json(); message.innerText = data.message; if (response.ok) setTimeout(() => location.href = "login.html", 1000); }
  catch (error) { message.innerText = "Could not connect to server."; }
});
const loginForm = document.getElementById("login-form");
if (loginForm) loginForm.addEventListener("submit", async event => {
  event.preventDefault(); const message = document.getElementById("auth-message");
  try { const response = await fetch(`${API_URL}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: document.getElementById("email").value.trim(), password: document.getElementById("password").value }) }); const data = await response.json(); message.innerText = data.message; if (response.ok) { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); setTimeout(() => location.href = "index.html", 800); } }
  catch (error) { message.innerText = "Could not connect to server."; }
});
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) checkoutForm.addEventListener("submit", async event => {
  event.preventDefault(); const message = document.getElementById("order-message");
  ["name-error", "email-error", "phone-error", "address-error"].forEach(id => { const el = document.getElementById(id); if (el) el.innerText = ""; });
  const customerName = document.getElementById("name").value.trim(), email = document.getElementById("email").value.trim(), phone = document.getElementById("phone").value.trim(), address = document.getElementById("address").value.trim();
  let valid = true; if (!customerName) { document.getElementById("name-error").innerText = "Please enter your name."; valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("email-error").innerText = "Enter a valid email."; valid = false; }
  if (!/^(03\d{9}|\+923\d{9})$/.test(phone)) { document.getElementById("phone-error").innerText = "Enter a valid Pakistani phone number."; valid = false; }
  if (!address) { document.getElementById("address-error").innerText = "Please enter your address."; valid = false; }
  if (!cart.length) { alert("Your cart is empty."); valid = false; } if (!valid) return;
  const token = localStorage.getItem("token"); if (!token) { alert("Please login before placing an order."); location.href = "login.html"; return; }
  try {
    const response = await fetch(`${API_URL}/orders`, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }, body: JSON.stringify({ customerName, email, phone, address, items: cart.map(item => ({ productId: item.id, quantity: item.quantity })) }) });
    const data = await response.json(); message.innerText = data.message;
    if (response.ok) { cart = []; saveCart(); updateCartCount(); checkoutForm.reset(); }
  } catch (error) { message.innerText = "Could not connect to server."; }
});
updateCartCount(); displayCart(); loadProducts(); loadSingleProduct();
