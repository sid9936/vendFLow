/* ========================================
   Billing & Invoicing Demo Module
   ======================================== */

const BillingDemo = {
    storageKey: 'vendflow_invoices',

    init: function() {
        // Set default date to today
        const dateInput = document.getElementById('invoice-date');
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
        this.render();
    },

    getInvoices: function() {
        return AIVendor.Storage.get(this.storageKey, []);
    },

    saveInvoices: function(invoices) {
        AIVendor.Storage.set(this.storageKey, invoices);
    },

    createInvoice: function() {
        document.getElementById('invoice-form').reset();
        document.getElementById('invoice-date').value = new Date().toISOString().split('T')[0];
        AIVendor.openModal('invoice-modal');
    },

    saveInvoice: function() {
        const form = document.getElementById('invoice-form');
        const customerName = document.getElementById('invoice-customer').value;
        const date = document.getElementById('invoice-date').value;
        const notes = document.getElementById('invoice-notes').value;

        if (!customerName || !date) {
            AIVendor.showAlert('Please fill in required fields.', 'error', 'alert-container');
            return;
        }

        const itemsText = document.getElementById('invoice-items').value.trim();
        const lineItems = [];

        if (itemsText) {
            const lines = itemsText.split('\n');
            lines.forEach(line => {
                const parts = line.split(',').map(p => p.trim());
                if (parts.length >= 3) {
                    const qty = parseInt(parts[1]);
                    const price = parseFloat(parts[2]);
                    if (!isNaN(qty) && !isNaN(price)) {
                        lineItems.push({
                            description: parts[0],
                            quantity: qty,
                            unitPrice: price,
                            total: qty * price
                        });
                    }
                }
            });
        }

        const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + tax;

        const invoice = {
            id: AIVendor.generateId(),
            invoiceNumber: 'INV-' + Date.now().toString().slice(-6),
            customerName: customerName,
            date: date,
            dueDate: this.calculateDueDate(date),
            lineItems: lineItems,
            subtotal: subtotal,
            tax: tax,
            total: total,
            status: 'pending',
            notes: notes,
            createdAt: new Date().toISOString()
        };

        const invoices = this.getInvoices();
        invoices.unshift(invoice); // Add to beginning
        this.saveInvoices(invoices);

        AIVendor.closeModal('invoice-modal');
        AIVendor.showAlert('Invoice created successfully!', 'success', 'alert-container');
        this.render();
    },

    calculateDueDate: function(dateStr, days = 30) {
        const date = new Date(dateStr);
        date.setDate(date.getDate() + days);
        return date.toISOString().split('T')[0];
    },

    markAsPaid: function(id) {
        const invoices = this.getInvoices();
        const index = invoices.findIndex(inv => inv.id === id);
        if (index > -1) {
            invoices[index].status = 'paid';
            invoices[index].paidAt = new Date().toISOString();
            this.saveInvoices(invoices);
            AIVendor.showAlert('Invoice marked as paid!', 'success', 'alert-container');
            this.render();
        }
    },

    deleteInvoice: function(id) {
        if (!confirm('Are you sure you want to delete this invoice?')) return;

        const invoices = this.getInvoices();
        const filtered = invoices.filter(inv => inv.id !== id);
        this.saveInvoices(filtered);
        AIVendor.showAlert('Invoice deleted successfully!', 'success', 'alert-container');
        this.render();
    },

    getStatusBadge: function(status) {
        if (status === 'paid') {
            return '<span style="background: #10b981; color: white; padding: 2px 10px; border-radius: 4px; font-size: 0.75rem;">Paid</span>';
        }
        return '<span style="background: #f59e0b; color: white; padding: 2px 10px; border-radius: 4px; font-size: 0.75rem;">Pending</span>';
    },

    render: function() {
        const container = document.getElementById('invoice-list');
        if (!container) return;

        const invoices = this.getInvoices();

        if (invoices.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                    </svg>
                    <h3>No Invoices Yet</h3>
                    <p>Click "Create Invoice" to create your first invoice, or "Load Sample Data" to see a demo.</p>
                </div>
            `;
            return;
        }

        let html = `
            <div class="data-table-wrapper">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Invoice #</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Due Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        invoices.forEach(invoice => {
            html += `
                <tr>
                    <td><strong>${invoice.invoiceNumber}</strong></td>
                    <td>${invoice.customerName}</td>
                    <td>${AIVendor.formatDate(invoice.date)}</td>
                    <td>${AIVendor.formatDate(invoice.dueDate)}</td>
                    <td>${AIVendor.formatCurrency(invoice.total)}</td>
                    <td>${this.getStatusBadge(invoice.status)}</td>
                    <td class="actions">
                        ${invoice.status === 'pending' ? `<button class="btn btn-outline btn-sm" onclick="BillingDemo.markAsPaid('${invoice.id}')">Mark Paid</button>` : ''}
                        <button class="btn btn-primary btn-sm" style="background: #dc2626; border-color: #dc2626;" onclick="BillingDemo.deleteInvoice('${invoice.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        container.innerHTML = html;
    },

    seedDemo: function() {
        const demoInvoices = [
            {
                id: AIVendor.generateId(),
                invoiceNumber: 'INV-1001',
                customerName: 'ABC Restaurant',
                date: '2026-03-28',
                dueDate: '2026-04-27',
                lineItems: [
                    { description: 'Organic Coffee Beans (5kg)', quantity: 3, unitPrice: 74.95, total: 224.85 },
                    { description: 'All-Purpose Cleaner (case)', quantity: 2, unitPrice: 54.99, total: 109.98 }
                ],
                subtotal: 334.83,
                tax: 26.79,
                total: 361.62,
                status: 'paid',
                notes: 'Thank you for your business!',
                createdAt: new Date().toISOString(),
                paidAt: new Date().toISOString()
            },
            {
                id: AIVendor.generateId(),
                invoiceNumber: 'INV-1002',
                customerName: 'XYZ Office Supplies',
                date: '2026-04-01',
                dueDate: '2026-05-01',
                lineItems: [
                    { description: 'LED Light Bulbs (4-pack)', quantity: 10, unitPrice: 12.99, total: 129.90 },
                    { description: 'Wireless Mouse', quantity: 5, unitPrice: 24.99, total: 124.95 }
                ],
                subtotal: 254.85,
                tax: 20.39,
                total: 275.24,
                status: 'pending',
                notes: '',
                createdAt: new Date().toISOString()
            },
            {
                id: AIVendor.generateId(),
                invoiceNumber: 'INV-1003',
                customerName: 'Fresh Mart Grocery',
                date: '2026-04-03',
                dueDate: '2026-05-03',
                lineItems: [
                    { description: 'Basmati Rice (5kg)', quantity: 8, unitPrice: 22.99, total: 183.92 },
                    { description: 'Premium Tea Collection', quantity: 4, unitPrice: 15.99, total: 63.96 }
                ],
                subtotal: 247.88,
                tax: 19.83,
                total: 267.71,
                status: 'pending',
                notes: 'Bulk order discount applied',
                createdAt: new Date().toISOString()
            }
        ];

        this.saveInvoices(demoInvoices);
        AIVendor.showAlert('Sample data loaded successfully!', 'success', 'alert-container');
        this.render();
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('invoice-list')) {
        BillingDemo.init();
    }
});