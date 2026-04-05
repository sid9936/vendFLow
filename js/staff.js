/* ========================================
   Staff Management Demo Module
   ======================================== */

const StaffDemo = {
    storageKey: 'vendflow_staff',

    init: function() {
        this.render();
    },

    getEmployees: function() {
        return AIVendor.Storage.get(this.storageKey, []);
    },

    saveEmployees: function(employees) {
        AIVendor.Storage.set(this.storageKey, employees);
    },

    addEmployee: function() {
        document.getElementById('employee-form').reset();
        document.getElementById('employee-id').value = '';
        document.getElementById('employee-shift').value = 'morning';
        document.getElementById('employee-modal-title').textContent = 'Add Employee';
        AIVendor.openModal('employee-modal');
    },

    editEmployee: function(id) {
        const employees = this.getEmployees();
        const employee = employees.find(e => e.id === id);
        if (!employee) return;

        document.getElementById('employee-id').value = employee.id;
        document.getElementById('employee-firstname').value = employee.firstName;
        document.getElementById('employee-lastname').value = employee.lastName;
        document.getElementById('employee-email').value = employee.email;
        document.getElementById('employee-phone').value = employee.phone || '';
        document.getElementById('employee-role').value = employee.role;
        document.getElementById('employee-hourly-rate').value = employee.hourlyRate;
        document.getElementById('employee-shift').value = employee.shift || 'morning';
        document.getElementById('employee-modal-title').textContent = 'Edit Employee';
        AIVendor.openModal('employee-modal');
    },

    saveEmployee: function() {
        const form = document.getElementById('employee-form');
        if (!AIVendor.validateForm(form)) return;

        const id = document.getElementById('employee-id').value;
        const employeeData = {
            id: id || AIVendor.generateId(),
            firstName: document.getElementById('employee-firstname').value,
            lastName: document.getElementById('employee-lastname').value,
            email: document.getElementById('employee-email').value,
            phone: document.getElementById('employee-phone').value,
            role: document.getElementById('employee-role').value,
            hourlyRate: parseFloat(document.getElementById('employee-hourly-rate').value),
            shift: document.getElementById('employee-shift').value,
            hoursWorked: id ? (this.getEmployees().find(e => e.id === id)?.hoursWorked || 0) : 0,
            updatedAt: new Date().toISOString()
        };

        if (id) {
            const employees = this.getEmployees();
            const index = employees.findIndex(e => e.id === id);
            if (index > -1) {
                employeeData.createdAt = employees[index].createdAt;
                employeeData.hoursWorked = employees[index].hoursWorked;
                employees[index] = employeeData;
                this.saveEmployees(employees);
                AIVendor.showAlert('Employee updated successfully!', 'success', 'alert-container');
            }
        } else {
            employeeData.createdAt = new Date().toISOString();
            employeeData.hoursWorked = 0;
            const employees = this.getEmployees();
            employees.push(employeeData);
            this.saveEmployees(employees);
            AIVendor.showAlert('Employee added successfully!', 'success', 'alert-container');
        }

        AIVendor.closeModal('employee-modal');
        this.render();
    },

    deleteEmployee: function(id) {
        if (!confirm('Are you sure you want to delete this employee? This action cannot be undone.')) return;

        const employees = this.getEmployees();
        const filtered = employees.filter(e => e.id !== id);
        this.saveEmployees(filtered);
        AIVendor.showAlert('Employee deleted successfully!', 'success', 'alert-container');
        this.render();
    },

    getShiftLabel: function(shift) {
        const labels = {
            morning: 'Morning (6AM - 2PM)',
            afternoon: 'Afternoon (2PM - 10PM)',
            night: 'Night (10PM - 6AM)',
            flexible: 'Flexible'
        };
        return labels[shift] || shift;
    },

    getRoleBadge: function(role) {
        const colors = {
            manager: '#8b5cf6',
            cashier: '#06b6d4',
            'stock clerk': '#f59e0b',
            'sales associate': '#10b981',
            delivery: '#ec4899'
        };
        const color = colors[role] || '#64748b';
        return `<span style="background: ${color}; color: white; padding: 2px 10px; border-radius: 4px; font-size: 0.75rem; text-transform: capitalize;">${role}</span>`;
    },

    render: function() {
        const container = document.getElementById('staff-list');
        if (!container) return;

        const employees = this.getEmployees();

        if (employees.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <line x1="9" y1="9" x2="15" y2="9"/>
                        <line x1="9" y1="13" x2="15" y2="13"/>
                        <line x1="9" y1="17" x2="12" y2="17"/>
                    </svg>
                    <h3>No Staff Members</h3>
                    <p>Click "Add Employee" to add your first staff member, or "Load Sample Data" to see a demo.</p>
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
                            <th>Role</th>
                            <th>Hourly Rate</th>
                            <th>Shift</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        employees.forEach(employee => {
            html += `
                <tr>
                    <td><strong>${employee.firstName} ${employee.lastName}</strong></td>
                    <td>${employee.email}</td>
                    <td>${employee.phone || '-'}</td>
                    <td>${this.getRoleBadge(employee.role)}</td>
                    <td>${AIVendor.formatCurrency(employee.hourlyRate)}</td>
                    <td>${this.getShiftLabel(employee.shift)}</td>
                    <td class="actions">
                        <button class="btn btn-outline btn-sm" onclick="StaffDemo.editEmployee('${employee.id}')">Edit</button>
                        <button class="btn btn-primary btn-sm" style="background: #dc2626; border-color: #dc2626;" onclick="StaffDemo.deleteEmployee('${employee.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        container.innerHTML = html;
    },

    seedDemo: function() {
        const demoEmployees = [
            { id: AIVendor.generateId(), firstName: 'Amanda', lastName: 'Brooks', email: 'amanda.b@vendflow.com', phone: '(555) 111-2222', role: 'manager', hourlyRate: 28.00, shift: 'flexible', hoursWorked: 168, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'James', lastName: 'Wilson', email: 'james.w@vendflow.com', phone: '(555) 222-3333', role: 'cashier', hourlyRate: 16.50, shift: 'morning', hoursWorked: 145, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Sofia', lastName: 'Garcia', email: 'sofia.g@vendflow.com', phone: '(555) 333-4444', role: 'cashier', hourlyRate: 16.00, shift: 'afternoon', hoursWorked: 132, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Michael', lastName: 'Thompson', email: 'michael.t@vendflow.com', phone: '(555) 444-5555', role: 'stock clerk', hourlyRate: 17.50, shift: 'morning', hoursWorked: 156, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Emily', lastName: 'Davis', email: 'emily.d@vendflow.com', phone: '(555) 555-6666', role: 'sales associate', hourlyRate: 15.00, shift: 'afternoon', hoursWorked: 98, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: AIVendor.generateId(), firstName: 'Carlos', lastName: 'Martinez', email: 'carlos.m@vendflow.com', phone: '(555) 666-7777', role: 'delivery', hourlyRate: 18.00, shift: 'morning', hoursWorked: 124, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        ];

        this.saveEmployees(demoEmployees);
        AIVendor.showAlert('Sample data loaded successfully!', 'success', 'alert-container');
        this.render();
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('staff-list')) {
        StaffDemo.init();
    }
});