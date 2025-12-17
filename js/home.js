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
]

let productContainer = document.querySelector('.product-container');

let favRaw = localStorage.getItem('favorites');
let favorites = favRaw && favRaw.length ? favRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n)) : [];

let cartRaw = localStorage.getItem('cart');
let cart = cartRaw && cartRaw.length ? cartRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n)) : [];

products.forEach(product => 
  {
    let productCard = document.createElement('div');
    productCard.className = 'product-card';

    let isFavorite = favorites.includes(product.id);
    let inCart = cart.includes(product.id);

    // store a lowercase title for fast searching
    productCard.dataset.title = product.title.toLowerCase();

    productCard.innerHTML = `
        <div class="product-image-wrapper">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price}</p>
        <div class="product-actions">
            <button class="btn-favorite ${isFavorite ? 'active' : ''}" title="Add to Favorites">
                <span class="heart-icon">♥</span>
            </button>
            <button class="btn-cart ${inCart ? 'active' : ''}" title="Add to Cart">
                <span class="cart-icon">🛒</span>
            </button>
        </div>
    `;

    let favoriteBtn = productCard.querySelector('.btn-favorite');
    let cartBtn = productCard.querySelector('.btn-cart');

    favoriteBtn.addEventListener('click', function() {
        let idx = favorites.indexOf(product.id);
        if (idx > -1) {
            favorites.splice(idx, 1);
            this.classList.remove('active');
        } else {
            favorites.push(product.id);
            this.classList.add('active');
        }
        localStorage.setItem('favorites', favorites.join(','));
    });

    cartBtn.addEventListener('click', function() {
        const cartRaw = localStorage.getItem('cart');
        const currentCart = cartRaw && cartRaw.length ? cartRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n)) : [];
        
        let idx = currentCart.indexOf(product.id);
        if (idx > -1) {
            currentCart.splice(idx, 1);
            this.classList.remove('active');
        } else {
            currentCart.push(product.id);
            this.classList.add('active');
        }
        
        localStorage.setItem('cart', currentCart.join(','));
    });

    productContainer.appendChild(productCard);
});

// Search functionality
let searchInput = document.getElementById('searchBox')

function applySearch(term) {
  let q = (term || '').trim().toLowerCase();
  let productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    if (!q) {
      card.style.display = '';
      return;
    }
    let title = card.dataset.title || card.querySelector('h3').textContent.toLowerCase();

    card.style.display = title.includes(q) ? '' : 'none';
  })
}

if (searchInput) {
  searchInput.addEventListener('input', function() {
    applySearch(this.value);
  });
}




