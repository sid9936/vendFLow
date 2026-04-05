/* ========================================
   Customer Management Demo Module
   ======================================== */

const CustomerDemo = {
    storageKey: 'vendflow_customers',

    init: function() {
        this.render();
    },

    getCustomers: function() {
        return AIVendor.Storage.get(this.storageKey, []);
    },

    saveCustomers: function(customers) {
        AIVendor.Storage.set(this.storageKey, customers);
    },

    addCustomer: function() {
        document.getElementById('customer-form').reset();
        document.getElementById('customer-id').value = '';
        document.getElementById('customer-tier').value = 'bronze';
        document.getElementById('customer-modal-title').textContent = 'Add Customer';
        AIVendor.openModal('customer-modal');
    },

    editCustomer: function(id) {
        const customers = this.getCustomers();
        const customer = customers.find(c => c.id === id);
        if (!customer) return;

        document.getElementById('customer-id').value = customer.id;
        document.getElementById('customer-firstname').value = customer.firstName;
        document.getElementById('customer-lastname').value = customer.lastName;
        document.getElementById('customer-email').value = customer.email;
        document.getElementById('customer-phone').value = customer.phone || '';
        document.getElementById('customer-tier').value = customer.tier || 'bronze';
        document.getElementById('customer-notes').value = customer.notes || '';
        document.getElementById('customer-modal-title').textContent = 'Edit Customer';
        AIVendor.openModal('customer-modal');
    },

    saveCustomer: function() {
        const form = document.getElementById('customer-form');
        if (!AIVendor.validateForm(form)) return;

        const id = document.getElementById('customer-id').value;
        const customerData = {
            id: id || AIVendor.generateId(),
            firstName: document.getElementById('customer-firstname').value,
            lastName: document.getElementById('customer-lastname').value,
            email: document.getElementById('customer-email').value,
            phone: document.getElementById('customer-phone').value,
            tier: document.getElementById('customer-tier').value,
            notes: document.getElementById('customer-notes').value,
            totalPurchases: id ? (this.getCustomers().find(c => c.id === id)?.totalPurchases || 0) : 0,
            updatedAt: new Date().toISOString()
        };

        if (id) {
            const customers = this.getCustomers();
            const index = customers.findIndex(c => c.id === id);
            if (index > -1) {
                customerData.createdAt = customers[index].createdAt;
                customerData.totalPurchases = customers[index].totalPurchases;
                customers[index] = customerData;
                this.saveCustomers(customers);
                AIVendor.showAlert('Customer updated successfully!', 'success', 'alert-container');
            }
        } else {
            customerData.createdAt = new Date().toISOString();
            const customers = this.getCustomers();
            customers.push(customerData);
            this.saveCustomers(customers);
            AIVendor.showAlert('Customer added successfully!', 'success', 'alert-container');
        }

        AIVendor.closeModal('customer-modal');
        this.render();
    },

    deleteCustomer: function(id) {
        if (!confirm('Are you sure you want to delete this customer?')) return;

        const customers = this.getCustomers();
        const filtered = customers.filter(c => c.id !== id);
        this.saveCustomers(filtered);
        AIVendor.showAlert('Customer deleted successfully!', 'success', 'alert-container');
        this.render();
    },

    getTierBadge: function(tier) {
        const colors = {
            bronze: '#cd7f32',
            silver: '#c0c0c0',
            gold: '#ffd700',
            platinum: '#e5e4e2'
        };
        const color = colors[tier] || colors.bronze;
        return `<span style="background: ${color}; color: #1e293b; padding: 2px 10px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">${tier}</span>`;
    },

    render: function() {
        const container = document.getElementById('customer-list');
        if (!container) return;

        const customers = this.getCustomers();

        if (customers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                    </svg>
                    <h3>No Customers Yet</h3>
                    <p>Click "Add Customer" to add your first customer, or "Load Sample Data" to see a demo.</p>
                </div>
            `;
            return;
        }

        let html = `
            <div class="data-table-wrapper">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Loyalty Tier</th>
                            <th>Total Purchases</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        customers.forEach(customer => {
            html += `
                <tr>
                    <td><strong>${customer.firstName} ${customer.lastName}</strong></td>
                    <td>${customer.email}</td>
                    <td>${customer.phone || '-'}</td>
                    <td>${this.getTierBadge(customer.tier)}</td>
                    <td>${AIVendor.formatCurrency(customer.totalPurchases || 0)}</td>
                    <td class="actions">
                        <button class="btn btn-outline btn-sm" onclick="CustomerDemo.editCustomer('${customer.id}')">Edit</button>
                        <button class="btn btn-primary btn-sm" style="background: #dc2626; border-color: #dc2626;" onclick="CustomerDemo.deleteCustomer('${customer.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        container.innerHTML = html;
    },

    seedDemo: function() {
        const demoCustomers = [
            { id: AIVendor.generateId(), firstName: 'Jennifer', lastName: 'Martinez', email: 'jennifer.m@email.com', phone: '(555) 234-5678', tier: 'platinum', notes: 'VIP customer - prefers premium brands', totalPurchases: 2847.50, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'David', lastName: 'Chen', email: 'david.chen@email.com', phone: '(555) 345-6789', tier: 'gold', notes: 'Regular weekly shopper', totalPurchases: 1523.00, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Maria', lastName: 'Santos', email: 'maria.s@email.com', phone: '(555) 456-7890', tier: 'silver', notes: '', totalPurchases: 678.25, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Robert', lastName: 'Johnson', email: 'rjohnson@email.com', phone: '(555) 567-8901', tier: 'bronze', notes: 'New customer - joined last month', totalPurchases: 145.00, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Lisa', lastName: 'Anderson', email: 'lisa.a@email.com', phone: '(555) 678-9012', tier: 'gold', notes: 'Prefers organic products', totalPurchases: 1892.75, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        ];

        this.saveCustomers(demoCustomers);
        AIVendor.showAlert('Sample data loaded successfully!', 'success', 'alert-container');
        this.render();
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('customer-list')) {
        CustomerDemo.init();
    }
});