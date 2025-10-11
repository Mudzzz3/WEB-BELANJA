// Fungsi helper format rupiah
function formatRupiah(angka) {
  angka = angka * 1000;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(angka);
}

// =============== ADD TO CART  ===============
function addToCart(productName, productPrice, productImg) {
  let isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    // simpan halaman sekarang supaya bisa balik setelah login
    localStorage.setItem("returnUrl", window.location.href);
    // munculkan popup login, bukan pindah halaman
    openModal();
    return;
  }

  const qty = parseInt(document.querySelector("input[type='number']")?.value) || 1;
  const size = document.querySelector("select") ? document.querySelector("select").value : "-";

  const product = {
    name: productName,
    price: productPrice,
    image: productImg,
    size: size,
    quantity: qty
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartBadge();
  alert("✅ Product berhasil ditambahkan ke keranjang!");
}


// =============== RENDER CART ===============
function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const table = document.getElementById("cart-items");

  if (!table) return;

  table.innerHTML = `
    <tr>
      <th>Product</th>
      <th>Size</th>
      <th>Quantity</th>
      <th>Subtotal</th>
    </tr>
  `;

  let subtotal = 0;

  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <div class="cart-info">
          <img src="${item.image}" width="80px">
          <div>
            <p>${item.name}</p>
            <small>${formatRupiah(item.price)}</small>
            <br>
            <a href="#" onclick="removeItem(${index})">Remove</a>
          </div>
        </div>
      </td>
      <td>${item.size}</td>
      <td>
        <input type="number" value="${item.quantity}" min="1"
          onchange="updateQuantity(${index}, this.value)">
      </td>
      <td>${formatRupiah(item.price * item.quantity)}</td>
    `;
    table.appendChild(row);

    subtotal += item.price * item.quantity;
  });

  const tax = subtotal * 0.10;
  const total = subtotal + tax;

  document.querySelector(".cart-subtotal-price").textContent = formatRupiah(subtotal);
  document.querySelector(".cart-tax-price").textContent = formatRupiah(tax);
  document.querySelector(".cart-total-price").textContent = formatRupiah(total);

  updateCartBadge();
}

// =============== UPDATE BADGE ===============
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = cart.length;
  }
}

// =============== REMOVE ITEM ===============
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// =============== UPDATE QTY ===============
function updateQuantity(index, qty) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity = parseInt(qty);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// =============== INIT ===============
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  updateCartBadge();

  // form login / register, 
  const loginForm = document.getElementById("LoginForm");
  const regForm = document.getElementById("RegForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function(e){
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "true");

      const returnUrl = localStorage.getItem("returnUrl");
      if(returnUrl){
        window.location.href = returnUrl;
        localStorage.removeItem("returnUrl");
      } else {
        window.location.href = "index.html";
      }
    });
  }

  if (regForm) {
    regForm.addEventListener("submit", function(e){
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "true");

      const returnUrl = localStorage.getItem("returnUrl");
      if(returnUrl){
        window.location.href = returnUrl;
        localStorage.removeItem("returnUrl");
      } else {
        window.location.href = "index.html";
      }
    });
  }
});

// ================= CHECKOUT =================
function checkoutOrder() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  alert("✅ Pesanan kamu sudah terkirim!");

  localStorage.removeItem("cart");
  updateCartBadge();
  renderCart();
}

// ================= POPUP =================
function openModal() {
  document.getElementById("loginModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("loginModal").style.display = "none";
}
window.addEventListener("click", function(e){
  const modal = document.getElementById("loginModal");
  if (e.target === modal) closeModal();
});