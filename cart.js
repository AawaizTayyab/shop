let cart = JSON.parse(localStorage.getItem("cart")) || [];

// add extra properties
cart = cart.map(item => ({
  ...item,
  qty: item.qty || 1,
  selected: item.selected ?? true
}));

function displayCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";

  let total = 0;

  cart.forEach((item, i) => {

    if (item.selected) {
      total += item.price * item.qty;
    }

    list.innerHTML += `
      <div class="cart-item">
        <input type="checkbox" 
          ${item.selected ? "checked" : ""} 
          onchange="toggleSelect(${i})">

        <img src="${item.image}">

        <div class="details">
          <h4>${item.name}</h4>
          <div class="price">$${item.price}</div>

          <div class="qty">
            <button onclick="changeQty(${i}, -1)">-</button>
            ${item.qty}
            <button onclick="changeQty(${i}, 1)">+</button>
          </div>

          <div class="remove" onclick="removeItem(${i})">Delete</div>
        </div>
      </div>
    `;
  });

  document.getElementById("itemsTotal").textContent = total;
  document.getElementById("grandTotal").textContent = total + 5;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(i, change) {
  cart[i].qty += change;
  if (cart[i].qty <= 0) cart.splice(i,1);
  displayCart();
}

function removeItem(i) {
  cart.splice(i,1);
  displayCart();
}

function toggleSelect(i) {
  cart[i].selected = !cart[i].selected;
  displayCart();
}

// Select All
document.getElementById("selectAll").addEventListener("change", function() {
  cart.forEach(item => item.selected = this.checked);
  displayCart();
});


document.addEventListener("DOMContentLoaded", () => {
  const checkoutBtn = document.getElementById("checkoutBtn");

  checkoutBtn.addEventListener("click", () => {
    // Save the current cart to localStorage (in case quantities were updated)
    localStorage.setItem("cart", JSON.stringify(cart));

    // Redirect to checkout page
    window.location.href = "checkout.html";
  });
});
displayCart();