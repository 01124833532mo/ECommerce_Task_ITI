 products = [
    { id: 1, name: "Smartphone X", title: "Smartphone X Pro", description: "High-performance smartphone with OLED display.", price: 799, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
    { id: 2, name: "Laptop Air", title: "Ultra Slim Laptop", description: "Lightweight laptop for work and gaming.", price: 1299, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { id: 3, name: "Bluetooth Headphones", title: "Wireless Noise Cancelling", description: "Immersive sound with deep bass.", price: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
    { id: 4, name: "Smartwatch", title: "Fitness Smartwatch 2025", description: "Tracks health metrics all day.", price: 149, image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b" },
    { id: 5, name: "Gaming Keyboard", title: "RGB Mechanical Keyboard", description: "Blue switch mechanical keyboard.", price: 89, image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68" },
    { id: 6, name: "Samrt Watch", title: "Ergonomic Pro Mouse", description: "Precision sensor and programmable buttons.", price: 49, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80" },
    { id: 7, name: "4K Monitor", title: "Ultra HD 27-inch Monitor", description: "Sharp and vivid colors for work and gaming.", price: 399, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { id: 8, name: "DSLR Camera", title: "Professional DSLR Camera", description: "High-quality photography tool.", price: 999, image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=500&q=80" },
    { id: 9, name: "Wireless Speaker", title: "Portable Bluetooth Speaker", description: "Crystal clear sound on the go.", price: 59, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80" },
    { id: 10, name: "KeyBoard Pro", title: "10-inch HD Tablet", description: "Perfect for study, movies, and work.", price: 349, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500&q=80" },
    { id: 11, name: "Speaker", title: "Virtual Reality Set", description: "Immersive VR gaming experience.", price: 299, image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=500&q=80" },
    { id: 12, name: "Drone", title: "4K Camera Drone", description: "Perfect aerial photography.", price: 499, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794" },
    { id: 13, name: "Wireless Charger", title: "Wireless Earbuds", description: "With active noise cancellation.", price: 129, image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&q=80" },
    { id: 14, name: "SSD HardDesk", title: "Fast Charging 20000mAh", description: "Charge devices multiple times.", price: 39, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" },
    { id: 15, name: "Powe Bank", title: "50-inch 4K Smart TV", description: "Netflix, YouTube, and more built-in.", price: 699, image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&q=80" }
];

let cartQuantities = {};

function parseQuantities(quantitiesRaw) {
    let quantities = {};
    if (quantitiesRaw && quantitiesRaw.length) {
        let pairs = quantitiesRaw.split('|');
        pairs.forEach(pair => {
            let [id, qua] = pair.split(':');
            quantities[Number(id)] = Number(qua);
        });
    }
    return quantities;
}

function convertobjtostring(quantities) 
{
    return Object.keys(quantities)
        .map(id => `${id}:${quantities[id]}`)
        .join('|');
}

function getCartItems() {
    let cartRaw = localStorage.getItem('cart');
    let cartIds = cartRaw && cartRaw.length ? cartRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n)) 
    : [];
    
    let quantitiesRaw = localStorage.getItem('cartQuantities');
    cartQuantities = parseQuantities(quantitiesRaw);
    
    return cartIds.map(id => {
        let product = products.find(p => p.id === id);

        return {
            ...product,
            quantity: cartQuantities[id] || 1 
        };
    });
}

let cartItems = getCartItems();

function renderProducts() {
    let container = document.querySelector('.product-container');
    container.innerHTML = '';

    cartItems = getCartItems();

    if (cartItems.length === 0) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        updateTotalPrice();
        return;
    }

    cartItems.forEach(item => {
        let subtotal = item.price * item.quantity;
        let card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.title}</h3>
            <p class="product-price">Price: $${item.price}</p>
            
            <div class="counter-section">
                <label for="quantity-${item.id}">Quantity:</label>
                <div class="counter-controls">
                    <button class="btn-decrease" onclick="decreaseQuantity(${item.id})">-</button>
                    <input type="number" id="quantity-${item.id}" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                    <button class="btn-increase" onclick="increaseQuantity(${item.id})">+</button>
                </div>
            </div>

            <p class="subtotal">Subtotal: $${subtotal.toFixed(2)}</p>

            <div class="product-actions">
                <button class="btn-remove-fav" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;

        container.appendChild(card);

    });

    updateTotalPrice();
}

function increaseQuantity(productId) {
    cartQuantities[productId] = (cartQuantities[productId] || 1) + 1;
    saveAndRender();
}

function decreaseQuantity(productId) {
    if (cartQuantities[productId] && cartQuantities[productId] > 1) {
        cartQuantities[productId]--;
    } else {
        removeFromCart(productId);
        return;
    }
    saveAndRender();
}

function removeFromCart(productId) {
    const cartRaw = localStorage.getItem('cart');
    const cartIds = cartRaw && cartRaw.length ? cartRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n)) : [];
    const updatedCart = cartIds.filter(id => id !== productId);
    
    localStorage.setItem('cart', updatedCart.join(','));
    
    delete cartQuantities[productId];
    localStorage.setItem('cartQuantities', convertobjtostring(cartQuantities));
    
    saveAndRender();
}

function updateTotalPrice() {
    cartItems = getCartItems();
    let total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let totalPriceElement = document.getElementById('total-price');
    if (totalPriceElement)
         {
        totalPriceElement.textContent = `Total Price: $${total.toFixed(2)}`;
    }
}

function saveAndRender() {
    localStorage.setItem('cartQuantities', convertobjtostring(cartQuantities));
    renderProducts();
}

document.addEventListener('DOMContentLoaded', () => 
{
    renderProducts();
});




