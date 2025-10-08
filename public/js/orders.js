const API_BASE = window.location.origin;

// Load orders
async function loadOrders() {
    const loading = document.getElementById('loading');
    const container = document.getElementById('ordersTable');
    
    try {
        loading.style.display = 'block';
        
        const response = await fetch(`${API_BASE}/api/orders`);
        const data = await response.json();
        
        loading.style.display = 'none';
        
        if (data.success && data.data.length > 0) {
            const table = `
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer Email</th>
                            <th>Total (KES)</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.data.map(order => `
                            <tr>
                                <td>#${order.id}</td>
                                <td>${order.customer_email}</td>
                                <td>KES ${parseFloat(order.total).toLocaleString('en-KE', {minimumFractionDigits: 2})}</td>
                                <td>${new Date(order.created_at).toLocaleDateString('en-KE')}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
            container.innerHTML = table;
        } else {
            container.innerHTML = '<p style="text-align:center;">No orders yet</p>';
        }
    } catch (err) {
        loading.style.display = 'none';
        container.innerHTML = `<p class="error">Failed to load orders: ${err.message}</p>`;
    }
}

// Create order
document.getElementById('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    const email = document.getElementById('customerEmail').value;
    const total = document.getElementById('totalAmount').value;
    
    try {
        const response = await fetch(`${API_BASE}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                customer_email: email,
                total: parseFloat(total),
                currency: 'KES'
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            messageDiv.textContent = `Order #${data.data.id} created successfully!`;
            messageDiv.className = 'message success';
            messageDiv.style.display = 'block';
            e.target.reset();
            loadOrders();
        } else {
            throw new Error(data.error);
        }
    } catch (err) {
        messageDiv.textContent = `Error: ${err.message}`;
        messageDiv.className = 'message error';
        messageDiv.style.display = 'block';
    }
});

// Load orders on page load
loadOrders();