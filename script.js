const productGrid = document.getElementById('product-grid');
const loadingText = document.getElementById('loading');
const cartPanel = document.getElementById('cart-panel');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

let productsData = []; // API থেকে আসা প্রোডাক্ট সেভ রাখার জন্য
let cart = []; // কার্টের আইটেম রাখার জন্য

// ১. লাইভ API থেকে প্রোডাক্ট ফেচ করা (Fetch API)
async function fetchProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8'); // ৮টি প্রোডাক্ট আনবে
        productsData = await response.json();
        
        loadingText.style.display = 'none'; // লোডিং টেক্সট হাইড করা
        renderProducts(productsData);
    } catch (error) {
        loadingText.textContent = "Failed to load products. Try again!";
        console.error("Error fetching data:", error);
    }
}

// ২. প্রোডাক্টগুলো ব্রাউজারে ফুটিয়ে তোলা (DOM Rendering)
function renderProducts(products) {
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <div class="img-container">
                <img src="${product.image}" alt="${product.title}" class="product-image">
            </div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        productGrid.appendChild(productCard);
    });
}

// ৩. কার্টে প্রোডাক্ট যোগ করার লজিক
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    
    // কার্টে অলরেডি প্রোডাক্টটি আছে কি না চেক করা
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

// ৪. কার্ট আপডেট এবং স্ক্রিনে দেখানো
function updateCart() {
    // কার্ট কাউন্ট আপডেট
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // কার্ট আইটেম লিস্ট রেন্ডার করা
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty!</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <small>${item.quantity} x $${item.price.toFixed(2)}</small>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    // টোটাল প্রাইজ হিসাব করা
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
}

// ৫. কার্ট থেকে প্রোডাক্ট ডিলিট করা
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// 🎛️ কার্ট ওপেন/ক্লোজ করার ফাংশন
function toggleCart() {
    cartPanel.classList.toggle('open');
}

// 💳 চেকআউট বাটন অ্যালার্ট
function checkout() {
    if(cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your order! Processing payment...");
        cart = [];
        updateCart();
        toggleCart();
    }
}

// পেজ লোড হলে API রান হবে
fetchProducts();