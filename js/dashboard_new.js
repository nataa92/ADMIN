// Dashboard functionality for admin index page
class DashboardManager {
    constructor() {
        this.init();
    }

    init() {
        this.updateDepartmentCounts();
        this.setupEventListeners();
    }

    // Update department item counts
    updateDepartmentCounts() {
        // Get RPL inventory count
        const rplInventory = this.getInventoryData('rplInventory');
        const rplCount = rplInventory.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('rpl-count').textContent = `${rplCount} Item`;

        // Get TJKT inventory count
        const tjktInventory = this.getInventoryData('tjktInventory');
        const tjktCount = tjktInventory.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('tjkt-count').textContent = `${tjktCount} Item`;

        // Get DKV inventory count
        const dkvInventory = this.getInventoryData('dkvInventory');
        const dkvCount = dkvInventory.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('dkv-count').textContent = `${dkvCount} Item`;

        // Get BC inventory count
        const bcInventory = this.getInventoryData('bcInventory');
        const bcCount = bcInventory.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('bc-count').textContent = `${bcCount} Item`;
    }

    // Get inventory data from localStorage
    getInventoryData(key) {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : [];
    }

    // Setup event listeners
    setupEventListeners() {
        // Add any dashboard-specific event listeners here
        document.getElementById('logoutBtn').addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin logout?')) {
                sessionStorage.removeItem('loggedIn');
                window.location.href = '../login.html';
            }
        });
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});
