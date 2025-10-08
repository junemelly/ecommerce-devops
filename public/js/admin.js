const API_BASE = window.location.origin;

// Load dashboard stats
async function loadStats() {
    try {
        // Get metrics
        const metricsResponse = await fetch(`${API_BASE}/metrics`);
        const metrics = await metricsResponse.json();
        
        document.getElementById('totalProducts').textContent = metrics.products_count;
        document.getElementById('totalOrders').textContent = metrics.orders_count;
        document.getElementById('uptime').textContent = `${Math.floor(metrics.uptime_seconds / 60)} min`;
        
        // Get health
        const healthResponse = await fetch(`${API_BASE}/health`);
        const health = await healthResponse.json();
        
        document.getElementById('healthStatus').textContent = health.status;
        document.getElementById('healthStatus').style.color = 
            health.status === 'healthy' ? 'var(--success)' : 'var(--danger)';
            
    } catch (err) {
        console.error('Failed to load stats:', err);
    }
}

// Add product
document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = document.getElementById('productPrice').value;
    const stock = document.getElementById('productStock').value;
    
    try {
        const response = await fetch(`${API_BASE}/api/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                category,
                price: parseFloat(price),
                stock: parseInt(stock),
                currency: 'KES'
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            messageDiv.textContent = ` Product "${name}" added successfully!`;
            messageDiv.className = 'message success';
            messageDiv.style.display = 'block';
            e.target.reset();
            loadStats();
        } else {
            throw new Error(data.error);
        }
    } catch (err) {
        messageDiv.textContent = `Error: ${err.message}`;
        messageDiv.className = 'message error';
        messageDiv.style.display = 'block';
    }
});

// Load stats on page load
loadStats();