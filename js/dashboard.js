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

        // For other departments, you can add similar logic when their inventory systems are implemented
        // For now, keeping the original counts as placeholders
        document.getElementById('tjkt-count').textContent = '98 Item';
        document.getElementById('dkv-count').textContent = '130 Item';
        document.getElementById('bc-count').textContent = '56 Item';
    }

    // Get inventory data from localStorage
    getInventoryData(key) {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : [];
    }

    // Setup event listeners
    setupEventListeners() {
        // Add any dashboard-specific event listeners here
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('Apakah Anda yakin ingin logout?')) {
                    sessionStorage.removeItem('loggedIn');
                    window.location.href = '../login.html';
                }
            });
        }
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});
