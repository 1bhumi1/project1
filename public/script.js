
function registerUser(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // check if already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    alert("Email already registered! Please log in instead.");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popupMessage");
  popupMessage.textContent = `Welcome ${name}! Your account has been created.`;
  popup.style.display = "flex";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 2000);
}

// ---------- LOGIN ----------
function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    const popup = document.getElementById("popup");
    const popupMessage = document.getElementById("popupMessage");
    popupMessage.textContent = `Welcome back, ${user.name}! Redirecting...`;
    popup.style.display = "flex";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 2000);
  } else {
    alert("Invalid credentials! Try again.");
  }
}

// ---------- LOGOUT ----------
function logoutUser() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUser");
  alert("You have been logged out.");
  window.location.href = "login.html";
}

// ---------- PAGE ACCESS CONTROL ----------
window.addEventListener("load", () => {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf("/") + 1);
  const isLoggedIn = localStorage.getItem("loggedIn");

  // Protect all except signup/login
  if (!isLoggedIn && page !== "login.html" && page !== "signup.html") {
    window.location.href = "login.html";
  }
});

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

const menuItems = [
  { id: 1, name: "FarmHouse Pizza", price: 250,url:"https://media.istockphoto.com/id/111963385/photo/pizza.jpg?s=612x612&w=0&k=20&c=aRLRwnAC1vEyCiHvt0PauhVbgGTH6eYTO96EwcN7WvQ=" },
  { id: 2, name: "Classic Burger", price: 150 ,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4OlnIDJtRRMlryONXsmdUXtRHHPdOh3we78dypb_ZQhR6tZwV6Hku0_0&s=10"},
  { id: 3, name: "French Fries", price: 100,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk1I83Z5tvsQTEFZQyzIOjqQMAUWShuTiw3VynDHOSi8PKVwqZIdu9zTM&s=10"},
  { id: 4, name: "Chocalate Smoothie", price: 150 ,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoISrZBJhs-O5i5p-zX23isUfZMeq6h-UwSWuI_ljtAzPiUzJR4JKMl_hQ&s=10"},
  { id: 5, name: "Masala Cheese Sandwich", price: 90,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5BD_B2c-hgTH5q2I00tJAusRBXTwbZ0s3fzpK-tXUG5pzaOGODkgxXyhe&s=10" },
  { id: 6, name: "Crispy Corn", price: 150,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW8rC6uLTFZ2irN-Nw25I8Z0eBE9v9eTRxCBX6kLDAwZQXmPI9nKV305cp&s=10" },
  { id: 7, name: "Brownie", price: 200,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMJm3Hm_rfuY4qy46L8boivF-28w2vCq_-HzCtWB-Mb0wSEfHR_gtiQ0&s=10" },
{ id: 8, name: "Chilli Paneer", price: 280,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjmKaqKRthnNS3IRQwU9ZWDsINTUEWAhzbOl3JXd8XH_sk4NV7X72Ha1-m&s=10" },

];  

const cart = {};
const menuDiv = document.getElementById("menu");
const cartList = document.getElementById("cart");
const totalSpan = document.getElementById("total");
const subtotalSpan = document.getElementById("subtotal");
const taxSpan = document.getElementById("tax");

const TAX_RATE = 0.05;

function renderMenu() {
  menuItems.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "menu-item";
    itemDiv.innerHTML = `
          <img src="${item.url}" alt="${item.name}" style="width: 150px; height: 150px;">

      <h3>${item.name}</h3>

      <p>₹${item.price}</p>
      <button onclick ="addToCart(${item.id})">Add to Cart</button>
    `;
    menuDiv.appendChild(itemDiv);
  });
}

function addToCart(id) {
  if (cart[id]) {
    cart[id].quantity += 1;
  } else {
    const item = menuItems.find(i => i.id === id);
    cart[id] = { ...item, quantity: 1 };
  }
  updateCart();
}

function updateCart() {
  cartList.innerHTML = "";
  let subtotal = 0;

  Object.values(cart).forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const li = document.createElement("li");
    li.textContent = `${item.name} (x${item.quantity}) - ₹${itemTotal}`;
  
    cartList.appendChild(li);
  });

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  subtotalSpan.textContent = subtotal.toFixed(2);
  taxSpan.textContent = tax.toFixed(2);
  totalSpan.textContent = total.toFixed(2);
}

function clearCart() {
  for (const key in cart) {
    delete cart[key];
  }
  updateCart();
}

renderMenu();




function saveBillAndRedirect() {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const bill = {
    items: Object.values(cart),
    subtotal: subtotalSpan.textContent,
    tax: taxSpan.textContent,
    total: totalSpan.textContent
  };
  localStorage.setItem("bill", JSON.stringify(bill));
  window.open("po.html", "_blank");
}
