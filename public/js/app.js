const API_BASE = window.location.origin;

// Fetch and display products
async function loadProducts(category = '', search = '') {
    const loading = document.getElementById('loading');
    const grid = document.getElementById('productsGrid');
    const error = document.getElementById('error');
    
    try {
        loading.style.display = 'block';
        grid.innerHTML = '';
        error.style.display = 'none';
        
        let url = `${API_BASE}/api/products?`;
        if (category) url += `category=${category}&`;
        if (search) url += `q=${search}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        loading.style.display = 'none';
        
        if (data.success && data.data.length > 0) {
            data.data.forEach(product => {
                const card = createProductCard(product);
                grid.appendChild(card);
            });
        } else {
            grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No products found</p>';
        }
    } catch (err) {
        loading.style.display = 'none';
        error.textContent = 'Failed to load products: ' + err.message;
        error.style.display = 'block';
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stockClass = product.stock > 50 ? '' : product.stock > 0 ? 'low' : 'out';
    const stockText = product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock';
    
    card.innerHTML = `
        <span class="product-category">${product.category || 'Uncategorized'}</span>
        <h3>${product.name}</h3>
        <p class="product-price">KES ${parseFloat(product.price).toLocaleString('en-KE', {minimumFractionDigits: 2})}</p>
        <p class="product-stock ${stockClass}">${stockText}</p>
    `;
    
    return card;
}

// Event listeners
document.getElementById('categoryFilter').addEventListener('change', (e) => {
    const search = document.getElementById('searchInput').value;
    loadProducts(e.target.value, search);
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    const category = document.getElementById('categoryFilter').value;
    loadProducts(category, e.target.value);
});

// Load products on page load
loadProducts();