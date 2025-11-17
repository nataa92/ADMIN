// Inventory Management System for DKV Department
class InventoryManagerDKV {
    constructor() {
        this.inventory = this.loadInventory();
        this.currentEditId = null;
        this.init();
    }

    // Initialize the application
    init() {
        this.renderInventory();
        this.setupEventListeners();
        this.updateTotalItems();
    }

    // Load inventory from localStorage or use default data
    loadInventory() {
        const saved = localStorage.getItem('dkvInventory');
        if (saved) {
            return JSON.parse(saved);
        }

        // Default inventory data for DKV
        return [
            {
                id: 1,
                name: 'Drawing Tablet Wacom',
                category: 'Hardware',
                quantity: 20,
                status: 'Available',
                condition: 'Good',
                description: 'Tablet untuk digital drawing dan design'
            },
            {
                id: 2,
                name: 'Adobe Creative Suite',
                category: 'Software',
                quantity: 30,
                status: 'Available',
                condition: 'Good',
                description: 'Software design grafis lengkap'
            },
            {
                id: 3,
                name: 'DSLR Camera Canon',
                category: 'Hardware',
                quantity: 15,
                status: 'Available',
                condition: 'Good',
                description: 'Kamera untuk photography dan videography'
            },
            {
                id: 4,
                name: 'Sketchbook A3',
                category: 'Equipment',
                quantity: 50,
                status: 'Available',
                condition: 'Good',
                description: 'Buku sketsa untuk manual drawing'
            },
            {
                id: 5,
                name: 'Color Printer Epson',
                category: 'Hardware',
                quantity: 10,
                status: 'Available',
                condition: 'Good',
                description: 'Printer untuk cetak desain berkualitas tinggi'
            },
            {
                id: 6,
                name: 'Lightbox A2',
                category: 'Equipment',
                quantity: 8,
                status: 'Available',
                condition: 'Good',
                description: 'Lightbox untuk tracing dan design'
            }
        ];
    }

    // Save inventory to localStorage
    saveInventory() {
        localStorage.setItem('dkvInventory', JSON.stringify(this.inventory));
    }

    // Render inventory items to the grid
    renderInventory() {
        const grid = document.getElementById('inventory-grid');
        grid.innerHTML = '';

        this.inventory.forEach(item => {
            const itemCard = this.createItemCard(item);
            grid.appendChild(itemCard);
        });
    }

    // Create HTML for an inventory item card
    createItemCard(item) {
        const card = document.createElement('div');
        card.className = 'inventory-card';
        card.innerHTML = `
            <h3 class="item-title">${item.name}</h3>
            <p class="item-meta">${item.category} | Qty: ${item.quantity}</p>
            <p class="status-badge status-${item.status.toLowerCase().replace(' ', '-')}">${item.status}</p>
            <p class="contion-badge contion-${item.condition.toLowerCase()}">${item.condition}</p>
            <div class="action-buttons">
                <button class="detail-btn">Lihat Detail</button>
                <button class="edit-btn" data-id="${item.id}">Edit</button>
                <button class="delete-btn" data-id="${item.id}">Hapus</button>
            </div>
        `;

        // Add event listeners for buttons
        const detailBtn = card.querySelector('.detail-btn');
        const editBtn = card.querySelector('.edit-btn');
        const deleteBtn = card.querySelector('.delete-btn');

        detailBtn.addEventListener('click', () => this.showItemDetails(item));
        editBtn.addEventListener('click', () => this.openEditModal(item));
        deleteBtn.addEventListener('click', () => this.deleteItem(item.id));

        return card;
    }

    // Setup event listeners
    setupEventListeners() {
        // Add item button
        document.getElementById('addItemBtn').addEventListener('click', () => this.openAddModal());

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => this.searchItems(e.target.value));

        // Modal close button
        document.querySelector('.close').addEventListener('click', () => this.closeModal());

        // Modal cancel button
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());

        // Form submission
        document.getElementById('itemForm').addEventListener('submit', (e) => this.handleFormSubmit(e));
    }

    // Open add item modal
    openAddModal() {
        this.currentEditId = null;
        document.getElementById('modalTitle').textContent = 'Tambah Item Baru';
        this.clearForm();
        document.getElementById('itemModal').style.display = 'block';
    }

    // Open edit item modal
    openEditModal(item) {
        this.currentEditId = item.id;
        document.getElementById('modalTitle').textContent = 'Edit Item';

        // Fill form with item data
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemQuantity').value = item.quantity;
        document.getElementById('itemStatus').value = item.status;
        document.getElementById('itemCondition').value = item.condition;
        document.getElementById('itemDescription').value = item.description || '';

        document.getElementById('itemModal').style.display = 'block';
    }

    // Close modal
    closeModal() {
        document.getElementById('itemModal').style.display = 'none';
        this.clearForm();
    }

    // Clear form fields
    clearForm() {
        document.getElementById('itemName').value = '';
        document.getElementById('itemCategory').value = 'Hardware';
        document.getElementById('itemQuantity').value = '';
        document.getElementById('itemStatus').value = 'Available';
        document.getElementById('itemCondition').value = 'Good';
        document.getElementById('itemDescription').value = '';
    }

    // Handle form submission
    handleFormSubmit(e) {
        e.preventDefault();

        const itemData = {
            name: document.getElementById('itemName').value,
            category: document.getElementById('itemCategory').value,
            quantity: parseInt(document.getElementById('itemQuantity').value),
            status: document.getElementById('itemStatus').value,
            condition: document.getElementById('itemCondition').value,
            description: document.getElementById('itemDescription').value
        };

        if (this.currentEditId) {
            // Update existing item
            this.updateItem(this.currentEditId, itemData);
        } else {
            // Add new item
            this.addItem(itemData);
        }

        this.closeModal();
    }

    // Add new item
    addItem(itemData) {
        const newId = Math.max(...this.inventory.map(item => item.id), 0) + 1;
        const newItem = {
            id: newId,
            ...itemData
        };

        this.inventory.push(newItem);
        this.saveInventory();
        this.renderInventory();
        this.updateTotalItems();
    }

    // Update existing item
    updateItem(id, itemData) {
        const index = this.inventory.findIndex(item => item.id === id);
        if (index !== -1) {
            this.inventory[index] = { id, ...itemData };
            this.saveInventory();
            this.renderInventory();
            this.updateTotalItems();
        }
    }

    // Delete item
    deleteItem(id) {
        if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
            this.inventory = this.inventory.filter(item => item.id !== id);
            this.saveInventory();
            this.renderInventory();
            this.updateTotalItems();
        }
    }

    // Search items
    searchItems(query) {
        const filteredItems = this.inventory.filter(item =>
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        );

        const grid = document.getElementById('inventory-grid');
        grid.innerHTML = '';

        if (filteredItems.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666;">Tidak ada item yang ditemukan.</p>';
            return;
        }

        filteredItems.forEach(item => {
            const itemCard = this.createItemCard(item);
            grid.appendChild(itemCard);
        });
    }

    // Show item details
    showItemDetails(item) {
        alert(`Detail Item:\n\nNama: ${item.name}\nKategori: ${item.category}\nJumlah: ${item.quantity}\nStatus: ${item.status}\nKondisi: ${item.condition}\nDeskripsi: ${item.description || 'Tidak ada deskripsi'}`);
    }

    // Update total items count
    updateTotalItems() {
        const totalItems = this.inventory.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('totalItems').textContent = `${totalItems} Item`;
    }
}

// Initialize the inventory manager when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Setup logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin logout?')) {
                sessionStorage.removeItem('loggedIn');
                window.location.href = '../login.html';
            }
        });
    }
    new InventoryManagerDKV();
});
