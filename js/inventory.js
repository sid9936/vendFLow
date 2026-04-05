/* ========================================
   Inventory Management Demo Module
   ======================================== */

const InventoryDemo = {
    storageKey: 'vendflow_inventory',

    init: function() {
        this.render();
    },

    getItems: function() {
        return AIVendor.Storage.get(this.storageKey, []);
    },

    saveItems: function(items) {
        AIVendor.Storage.set(this.storageKey, items);
    },

    addItem: function() {
        document.getElementById('item-form').reset();
        document.getElementById('item-id').value = '';
        document.getElementById('item-category').value = 'general';
        document.getElementById('item-min-stock').value = '10';
        document.getElementById('modal-title').textContent = 'Add Inventory Item';
        AIVendor.openModal('item-modal');
    },

    editItem: function(id) {
        const items = this.getItems();
        const item = items.find(i => i.id === id);
        if (!item) return;

        document.getElementById('item-id').value = item.id;
        document.getElementById('item-name').value = item.name;
        document.getElementById('item-sku').value = item.sku || '';
        document.getElementById('item-category').value = item.category || 'general';
        document.getElementById('item-quantity').value = item.quantity;
        document.getElementById('item-min-stock').value = item.minStock || 10;
        document.getElementById('item-price').value = item.price;
        document.getElementById('item-supplier').value = item.supplier || '';
        document.getElementById('modal-title').textContent = 'Edit Inventory Item';
        AIVendor.openModal('item-modal');
    },

    saveItem: function() {
        const form = document.getElementById('item-form');
        if (!AIVendor.validateForm(form)) return;

        const id = document.getElementById('item-id').value;
        const itemData = {
            id: id || AIVendor.generateId(),
            name: document.getElementById('item-name').value,
            sku: document.getElementById('item-sku').value,
            category: document.getElementById('item-category').value,
            quantity: parseInt(document.getElementById('item-quantity').value),
            minStock: parseInt(document.getElementById('item-min-stock').value) || 10,
            price: parseFloat(document.getElementById('item-price').value),
            supplier: document.getElementById('item-supplier').value,
            updatedAt: new Date().toISOString()
        };

        if (id) {
            // Update existing
            const items = this.getItems();
            const index = items.findIndex(i => i.id === id);
            if (index > -1) {
                itemData.createdAt = items[index].createdAt;
                items[index] = itemData;
                this.saveItems(items);
                AIVendor.showAlert('Item updated successfully!', 'success', 'alert-container');
            }
        } else {
            // Add new
            itemData.createdAt = new Date().toISOString();
            const items = this.getItems();
            items.push(itemData);
            this.saveItems(items);
            AIVendor.showAlert('Item added successfully!', 'success', 'alert-container');
        }

        AIVendor.closeModal('item-modal');
        this.render();
    },

    deleteItem: function(id) {
        if (!confirm('Are you sure you want to delete this item?')) return;

        const items = this.getItems();
        const filtered = items.filter(i => i.id !== id);
        this.saveItems(filtered);
        AIVendor.showAlert('Item deleted successfully!', 'success', 'alert-container');
        this.render();
    },

    getStatusBadge: function(item) {
        if (item.quantity === 0) {
            return '<span style="background: #dc2626; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">Out of Stock</span>';
        } else if (item.quantity <= item.minStock) {
            return '<span style="background: #f59e0b; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">Low Stock</span>';
        }
        return '<span style="background: #10b981; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">In Stock</span>';
    },

    render: function() {
        const container = document.getElementById('inventory-list');
        if (!container) return;

        const items = this.getItems();

        if (items.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                    <h3>No Inventory Items</h3>
                    <p>Click "Add Item" to add your first inventory item, or "Load Sample Data" to see a demo.</p>
                </div>
            `;
            return;
        }

        let html = `
            <div class="data-table-wrapper">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>SKU</th>
                            <th>Category</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Supplier</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        items.forEach(item => {
            html += `
                <tr>
                    <td><strong>${item.name}</strong></td>
                    <td>${item.sku || '-'}</td>
                    <td style="text-transform: capitalize;">${item.category}</td>
                    <td>${item.quantity}</td>
                    <td>${AIVendor.formatCurrency(item.price)}</td>
                    <td>${this.getStatusBadge(item)}</td>
                    <td>${item.supplier || '-'}</td>
                    <td class="actions">
                        <button class="btn btn-outline btn-sm" onclick="InventoryDemo.editItem('${item.id}')">Edit</button>
                        <button class="btn btn-primary btn-sm" style="background: #dc2626; border-color: #dc2626;" onclick="InventoryDemo.deleteItem('${item.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        container.innerHTML = html;
    },

    seedDemo: function() {
        const demoItems = [
            { id: AIVendor.generateId(), name: 'Organic Coffee Beans', sku: 'COF-001', category: 'food', quantity: 45, minStock: 20, price: 14.99, supplier: 'Premium Beans Co.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), name: 'All-Purpose Cleaner', sku: 'CLN-002', category: 'household', quantity: 8, minStock: 15, price: 5.49, supplier: 'Clean Supply Inc.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), name: 'Wireless Mouse', sku: 'ELE-003', category: 'electronics', quantity: 23, minStock: 10, price: 24.99, supplier: 'Tech Distributors', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), name: 'Cotton T-Shirt (M)', sku: 'CLO-004', category: 'clothing', quantity: 0, minStock: 12, price: 19.99, supplier: 'Fashion Wholesale', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), name: 'Basmati Rice 5kg', sku: 'FOO-005', category: 'food', quantity: 67, minStock: 25, price: 22.99, supplier: 'Global Foods', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), name: 'LED Light Bulbs (4-pack)', sku: 'ELE-006', category: 'electronics', quantity: 5, minStock: 20, price: 12.99, supplier: 'Tech Distributors', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        ];

        this.saveItems(demoItems);
        AIVendor.showAlert('Sample data loaded successfully!', 'success', 'alert-container');
        this.render();
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('inventory-list')) {
        InventoryDemo.init();
    }
});