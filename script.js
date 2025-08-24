const container = document.getElementById('product-container');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const cartCount = document.getElementById('cart-count');

const cartPopup = document.getElementById("cart-popup");
const cartItemsList = document.getElementById("cart-items");

// Load cart from localStorage or empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function filterProducts() {
  let category = categoryFilter.value;
  let price = priceFilter.value;

  let filtered = products.filter(p => {
    let inCategory = category === "all" || p.category === category;
    let inPrice = true;

    if (price !== "all") {
      const [min, max] = price.split("-").map(Number);
      inPrice = p.price >= min && p.price <= max;
    }

    return inCategory && inPrice;
  });

  showProducts(filtered);
}

function showProducts(items) {
  container.innerHTML = '';
  items.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price.toLocaleString('en-IN')}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  saveCart();
  alert(`${item.name} added to cart!`);
}

function removeFromCart(index) {
  cart.splice(index, 1); // remove item by index
  saveCart();            // update localStorage
  showCart();            // re-render cart
}

function showCart() {
  cartPopup.classList.remove("hidden");
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<li>Cart is empty</li>";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price.toLocaleString('en-IN')}
      <button onclick="removeFromCart(${index})" style="float:right;background:#ef4444;color:white;border:none;padding:2px 8px;border-radius:4px;cursor:pointer;">x</button>
    `;
    cartItemsList.appendChild(li);
  });

  // Add total
  const totalLi = document.createElement("li");
  totalLi.style.fontWeight = "bold";
  totalLi.style.borderTop = "1px solid #ddd";
  totalLi.style.marginTop = "10px";
  totalLi.style.paddingTop = "10px";
  totalLi.textContent = `Total: ₹${total.toLocaleString('en-IN')}`;
  cartItemsList.appendChild(totalLi);
}

function closeCart() {
  cartPopup.classList.add("hidden");
}

// Event Listeners
categoryFilter.addEventListener('change', filterProducts);
priceFilter.addEventListener('change', filterProducts);
document.querySelector('.cart').addEventListener('click', showCart);

// Initial Setup
showProducts(products);
updateCartCount();