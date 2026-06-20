/* ═══════════════════════════════════════════════════════════
   ACCOUNT PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

class AccountPage {
  constructor() {
    this.currentSection = 'dashboard';
    this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
    this.userProfile = JSON.parse(localStorage.getItem('userProfile') || '{"name":"User Name","email":"user@example.com"}');
    this.init();
  }

  init() {
    this.setupMenuItems();
    this.setupForms();
    this.displayDashboard();
  }

  setupMenuItems() {
    document.querySelectorAll('.menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('#logout-btn')) {
          this.logout();
          return;
        }

        const section = item.dataset.section;
        this.switchSection(section);
      });
    });
  }

  switchSection(section) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(el => {
      el.classList.remove('active');
    });

    // Deactivate all menu items
    document.querySelectorAll('.menu-item').forEach(el => {
      el.classList.remove('active');
    });

    // Show selected section
    document.getElementById(`${section}-section`).classList.add('active');
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    this.currentSection = section;

    // Call appropriate display function
    switch (section) {
      case 'dashboard':
        this.displayDashboard();
        break;
      case 'orders':
        this.displayAllOrders();
        break;
      case 'profile':
        this.displayProfile();
        break;
      case 'addresses':
        this.displayAddresses();
        break;
      case 'settings':
        this.displaySettings();
        break;
    }
  }

  displayDashboard() {
    const totalSpent = this.orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('total-orders').textContent = this.orders.length;
    document.getElementById('total-spent').textContent = `$${totalSpent.toFixed(2)}`;
    document.getElementById('loyalty-points').textContent = Math.floor(totalSpent * 10);
    document.getElementById('rewards').textContent = `$${(totalSpent * 0.05).toFixed(2)}`;

    const recentOrders = this.orders.slice(-5).reverse();
    const listHTML = recentOrders.map(order => `
      <div class="order-item-row">
        <div class="order-item-info">
          <div class="order-number">${order.id}</div>
          <div class="order-date">${order.date}</div>
        </div>
        <div class="order-status pending">In Progress</div>
        <div style="text-align: right;">
          <strong>$${(order.total + order.shipping).toFixed(2)}</strong>
        </div>
      </div>
    `).join('');

    document.getElementById('recent-orders-list').innerHTML = listHTML || '<p style="text-align: center; color: #999;">No orders yet</p>';
  }

  displayAllOrders() {
    const filterSelect = document.getElementById('order-filter');
    filterSelect.addEventListener('change', (e) => {
      const status = e.target.value;
      this.displayOrdersList(status);
    });

    this.displayOrdersList('all');
  }

  displayOrdersList(status = 'all') {
    const listHTML = this.orders.map(order => `
      <div class="order-item-row">
        <div class="order-item-info">
          <div class="order-number">${order.id}</div>
          <div class="order-date">${order.date}</div>
          <div>${order.items.length} items</div>
        </div>
        <div class="order-status pending">In Progress</div>
        <div style="text-align: right;">
          <strong>$${(order.total + order.shipping).toFixed(2)}</strong>
          <button class="btn btn-secondary" style="display: block; margin-top: 0.5rem; padding: 0.25rem 0.75rem; font-size: 0.75rem; width: 100%;">View</button>
        </div>
      </div>
    `).join('');

    document.getElementById('all-orders-list').innerHTML = listHTML || '<p style="text-align: center; color: #999;">No orders found</p>';
  }

  displayProfile() {
    const form = document.getElementById('profile-form');
    document.getElementById('profile-name').value = this.userProfile.name;
    document.getElementById('profile-email').value = this.userProfile.email;
  }

  displayAddresses() {
    const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    const listHTML = addresses.length > 0 ? addresses.map((addr, idx) => `
      <div class="address-card ${idx === 0 ? 'default' : ''}">
        ${idx === 0 ? '<div class="address-badge">Default</div>' : ''}
        <div class="address-name">${addr.name}</div>
        <div class="address-text">
          ${addr.address}<br>
          ${addr.city}, ${addr.state} ${addr.postal}<br>
          ${addr.country}
        </div>
        <div class="address-actions">
          <button onclick="alert('Edit address functionality')">Edit</button>
          <button onclick="alert('Delete address functionality')">Delete</button>
        </div>
      </div>
    `).join('') : '<p style="text-align: center; color: #999; padding: 2rem;">No saved addresses</p>';

    document.getElementById('addresses-list').innerHTML = listHTML;
  }

  displaySettings() {
    // Settings are displayed via checkboxes in HTML
  }

  setupForms() {
    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profile-name').value;
      const email = document.getElementById('profile-email').value;

      this.userProfile = { name, email };
      localStorage.setItem('userProfile', JSON.stringify(this.userProfile));

      store.showToast('✓ Profile updated successfully', 'success');
    });

    document.getElementById('add-address-btn').addEventListener('click', () => {
      const address = {
        name: prompt('Address name (e.g., Home, Office):'),
        address: prompt('Street address:'),
        city: prompt('City:'),
        state: prompt('State:'),
        postal: prompt('Postal code:'),
        country: prompt('Country:')
      };

      if (address.name && address.address) {
        const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
        addresses.push(address);
        localStorage.setItem('addresses', JSON.stringify(addresses));
        this.displayAddresses();
        store.showToast('✓ Address added successfully', 'success');
      }
    });

    document.getElementById('change-password-btn').addEventListener('click', () => {
      alert('Change password feature coming soon!');
    });

    document.getElementById('delete-account-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to delete your account? This cannot be undone.')) {
        localStorage.clear();
        window.location.href = 'index.html';
      }
    });

    document.getElementById('logout-btn').addEventListener('click', () => {
      this.logout();
    });
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('userProfile');
      window.location.href = 'index.html';
    }
  }
}

const accountPage = new AccountPage();
