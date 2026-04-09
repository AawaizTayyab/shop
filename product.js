// Get the selected product from localStorage
const product = JSON.parse(localStorage.getItem("selectedProduct"));

// Elements
const mainImage = document.getElementById("mainImage");
const thumbnailRow = document.getElementById("thumbnailRow");
const addToCartBtn = document.getElementById("addCartBtn");
const buyNowBtn = document.getElementById("buyNowBtn");
const wishlistBtn = document.getElementById("wishlistBtn");

// ===== IMAGE THUMBNAILS / ZOOM =====
mainImage.src = product.image;

const images = [product.image]; // you can add more images if available

images.forEach((imgSrc, idx) => {
  const img = document.createElement("img");
  img.src = imgSrc;
  if (idx === 0) img.classList.add("selected");
  img.onclick = () => {
    mainImage.src = imgSrc;
    document.querySelectorAll(".thumbnail-row img").forEach(i => i.classList.remove("selected"));
    img.classList.add("selected");
  };
  thumbnailRow.appendChild(img);
});

// ===== FILL PRODUCT DETAILS =====
document.getElementById("productName").textContent = product.name;
document.getElementById("productPrice").textContent = "$" + product.price;

// Ratings (demo)
const ratingEl = document.getElementById("ratings");
const rating = product.rating || 4;
ratingEl.innerHTML = "";
for (let i = 1; i <= 5; i++) {
  ratingEl.innerHTML += `<span>${i <= rating ? "★" : "☆"}</span>`;
}

// ===== ADD TO CART =====
addToCartBtn.addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(p => p.name === product.name);

  if (existing) {
    existing.qty += 1; // increase quantity
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
});

// ===== BUY NOW =====
buyNowBtn.addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(p => p.name === product.name);

  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html"; // redirect to cart
});

// ===== WISHLIST =====
wishlistBtn.addEventListener("click", () => {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.find(p => p.name === product.name)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${product.name} added to wishlist!`);
  } else {
    alert(`${product.name} is already in wishlist!`);
  }
});