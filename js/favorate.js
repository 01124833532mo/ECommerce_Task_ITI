document.addEventListener('DOMContentLoaded', function() {
    let container = document.querySelector('.product-container');
    
    let favRaw = localStorage.getItem('favorites') || '';
    let favIds = favRaw && favRaw.length
        ? favRaw.split(',').map(n => Number(n)).filter(n => !isNaN(n))

        : [];


    if (favIds.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#666; padding:40px;">No favorite items yet. <a href="home.html">Continue shopping</a></p>';
        return;
    }

    // Filter products that are in favorites
    let favProducts = products.filter(p => favIds.includes(p.id));

    if (favProducts.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#666; padding:40px;">No favorite items found. <a href="home.html">Continue shopping</a></p>';
        return;
    }

    // Render favorite products
    container.innerHTML = '';
    favProducts.forEach(product => {
        let card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <p class="price">$${product.price}</p>
            <div class="product-actions">
                <button class="btn-remove-fav" title="Remove from favorites">Remove ✕</button>
            </div>
        `;

        let removeBtn = card.querySelector('.btn-remove-fav');
        removeBtn.addEventListener('click', function() {
          let idx = favIds.indexOf(product.id);
            if (idx > -1) favIds.splice(idx, 1);
            
            localStorage.setItem('favorites', favIds.join(','));
            
            card.remove();
            
            if (favIds.length === 0) {
                container.innerHTML = '<p style="text-align:center; color:#666; padding:40px;">No favorite items yet. <a href="home.html">Continue shopping</a></p>';
            }
        });

        container.appendChild(card);
    });
});
