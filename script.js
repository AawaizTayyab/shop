const products = [
  {name:"iPhone 14", price:999, image:"12.png", rating:5, category:"Electronics"},
  {name:"Laptop Pro", price:1200, image:"https://via.placeholder.com/200?text=Laptop", rating:4, category:"Electronics"},
  {name:"Headphones", price:150, image:"https://via.placeholder.com/200?text=Headphones", rating:4, category:"Electronics"},

  {name:"Shoes", price:80, image:"https://via.placeholder.com/200?text=Shoes", rating:5, category:"Fashion"},
  {name:"T-Shirt", price:25, image:"https://via.placeholder.com/200?text=Shirt", rating:4, category:"Fashion"},

  {name:"Chair", price:45, image:"https://via.placeholder.com/200?text=Chair", rating:4, category:"Home"},
  {name:"Lamp", price:30, image:"https://via.placeholder.com/200?text=Lamp", rating:5, category:"Home"},

  {name:"JS Book", price:20, image:"https://via.placeholder.com/200?text=Book", rating:5, category:"Books"},
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
  document.getElementById("cartCount").textContent = cart.length;
}

function displayProducts(list = products){
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(p => {

    let stars = "";
    for(let i=1;i<=5;i++){
      stars += i <= p.rating ? "★" : "☆";
    }

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <div class="price">$${p.price}</div>
      <div class="ratings">${stars}</div>
      <button class="addCart">Add to Cart</button>
      <button class="details">View</button>
    `;

    // ADD TO CART
    card.querySelector(".addCart").onclick = () => {
      let existing = cart.find(item => item.name === p.name);
      if(existing){ existing.qty += 1; }
      else { cart.push({...p, qty:1}); }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
    };

    // VIEW PRODUCT
    card.querySelector(".details").onclick = () => {
      localStorage.setItem("selectedProduct", JSON.stringify(p));
      window.location.href = "product.html";
    };

    container.appendChild(card);
  });
}

function filterCategory(cat){
  if(cat === "All") displayProducts(products);
  else displayProducts(products.filter(p => p.category === cat));
}

// SEARCH
document.getElementById("search").addEventListener("input", e=>{
  const val = e.target.value.toLowerCase();
  displayProducts(products.filter(p => p.name.toLowerCase().includes(val)));
});

// BURGER MENU
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger.onclick = () => {
  mobileMenu.style.display =
    mobileMenu.style.display === "flex" ? "none" : "flex";
};

window.onload = () => {
  displayProducts();
  updateCartCount();
};