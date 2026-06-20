/* ═══════════════════════════════════════════════════════════
   ORDER SUCCESS PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

class OrderSuccessPage {
  constructor() {
    this.orderId = null;
    this.order = null;
    this.init();
  }

  init() {
    this.loadOrder();
    this.displayOrder();
  }

  loadOrder() {
    const params = new URLSearchParams(window.location.search);
    this.orderId = params.get('order');

    if (!this.orderId) {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      if (orders.length > 0) {
        this.order = orders[orders.length - 1];
      }
    } else {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      this.order = orders.find(o => o.id === this.orderId);
    }

    if (!this.order) {
      window.location.href = 'index.html';
    }
  }

  displayOrder() {
    const today = new Date();
    const delivery = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    document.getElementById('order-number').textContent = this.order.id;
    document.getElementById('order-date').textContent = today.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    document.getElementById('order-total').textContent = `$${(this.order.total + this.order.shipping).toFixed(2)}`;

    const itemsHTML = this.order.items.map(item => `
      <div class="success-item">
        <div class="success-item-image">${item.icon}</div>
        <div class="success-item-name">${item.name}</div>
        <div class="success-item-qty">Qty: ${item.quantity}</div>
      </div>
    `).join('');

    document.getElementById('success-items').innerHTML = itemsHTML;
  }
}

const orderSuccessPage = new OrderSuccessPage();
