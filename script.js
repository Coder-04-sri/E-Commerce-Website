const products = [
  { id: 1, name: "T-Shirt", price: 499, img: "images/shopping.webp" },
  { id: 2, name: "Gown", price: 1499, img: "images/baby.jpg" },
  { id: 3, name: "Watch", price: 999, img: "images/download.jpg" },
   { id: 4, name: "WesternWear", price: 499, img: "images/image1.webp" },
  { id: 5, name: "Dosti", price: 1499, img: "images/baristerbabu.jpg" },
  { id: 6, name: "Ring", price: 999, img: "images/ring.jpg" },
   { id: 7, name: "Girls Crop top", price: 499, img: "images/image4.jpg" },
  { id: 8, name: "PartyWear", price: 1499, img: "images/big1.jpg" },
  { id: 9, name: "Frok", price: 999, img: "images/little2.jpg" },
   { id: 10, name: "T-Shirt (Girl)", price: 499, img: "images/girls.jpg" },
  { id: 11, name: "Kerala Saree", price: 1499, img: "images/kerala9.jpg" },
  { id: 12, name: "Shirt", price: 999, img: "images/dq.jpg" },
  { id: 13, name: "Midi", price: 499, img: "images/cute 2.webp" },
  { id: 14, name: "Shirt", price: 1499, img: "images/handsome1.jpg" },
  { id: 15, name: " Formal Shirt", price: 999, img: "images/image12.jpg" },
   { id: 16, name: "Formals", price: 999, img: "images/image3.jpg" },
];

const cart = [];

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

function renderProducts() {
  productList.innerHTML = '';
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });
  cartCount.textContent = cart.length;
  cartTotal.textContent = total;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase!");
  cart.length = 0;
  updateCart();
}

renderProducts();
