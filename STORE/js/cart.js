/* ═══════════════════════════════════════════════════════════
   SHOPPING CART PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

class CartPage {
  constructor() {
    this.cart = store.cart;
    this.promoCode = null;
    this.promoDiscount = 0;
    this.init();
  }

  init() {
    this.renderCart();
    this.setupEventListeners();
    this.updateSummary();
  }

  renderCart() {
    const cartItemsEl = document.getElementById('cart-items');
    
    if (this.cart.length === 0) {
      document.getElementById('empty-cart').style.display = 'block';
      document.querySelector('.cart-container').style.display = 'none';
      return;
    }

    document.getElementById('empty-cart').style.display = 'none';
    document.querySelector('.cart-container').style.display = 'grid';

    cartItemsEl.innerHTML = this.cart.map(item => `
      <div class="cart-item-row" data-id="${item.id}">
        <div class="item-image">${item.icon}</div>
        <div class="item-details">
          <div class="item-name">${item.name}</div>
          <div class="item-category">${item.category}</div>
          <div class="item-price">
            <span class="item-price-current">$${item.price.toFixed(2)}</span>
            <span class="item-price-original">$${item.original_price.toFixed(2)}</span>
          </div>
        </div>
        <div class="item-quantity">
          <button class="qty-btn qty-decrease" data-id="${item.id}">−</button>
          <input type="number" class="qty-input" value="${item.quantity}" min="1" data-id="${item.id}">
          <button class="qty-btn qty-increase" data-id="${item.id}">+</button>
        </div>
        <div class="item-total">
          <div class="item-total-price">$${(item.price * item.quantity).toFixed(2)}</div>
          <button class="item-remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');

    // Add event listeners
    cartItemsEl.querySelectorAll('.qty-decrease').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        const item = this.cart.find(i => i.id === id);
        if (item) {
          item.quantity = Math.max(1, item.quantity - 1);
          store.saveCart();
          this.renderCart();
          this.updateSummary();
        }
      });
    });

    cartItemsEl.querySelectorAll('.qty-increase').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        const item = this.cart.find(i => i.id === id);
        if (item) {
          item.quantity = Math.min(10, item.quantity + 1);
          store.saveCart();
          this.renderCart();
          this.updateSummary();
        }
      });
    });

    cartItemsEl.querySelectorAll('.qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = parseInt(e.target.dataset.id);
        const qty = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
        const item = this.cart.find(i => i.id === id);
        if (item) {
          item.quantity = qty;
          store.saveCart();
          this.renderCart();
          this.updateSummary();
        }
      });
    });

    cartItemsEl.querySelectorAll('.item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        store.removeFromCart(id);
        this.renderCart();
        this.updateSummary();
      });
    });
  }

  updateSummary() {
    const subtotal = store.getCartTotal();
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.1;
    const discount = this.promoDiscount;
    const total = subtotal + shipping + tax - discount;

    document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('summary-shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('summary-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('summary-total').textContent = `$${total.toFixed(2)}`;

    if (discount > 0) {
      document.getElementById('savings-section').style.display = 'block';
      document.getElementById('summary-promo').textContent = `-$${discount.toFixed(2)}`;
    }
  }

  setupEventListeners() {
    document.getElementById('apply-promo-btn').addEventListener('click', () => this.applyPromo());
    document.getElementById('checkout-btn').addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  }

  applyPromo() {
    const promoInput = document.getElementById('promo-input');
    const code = promoInput.value.toUpperCase().trim();

    // Sample promo codes
    const promoCodes = {
      'WELCOME10': 0.1,
      'SAVE20': 0.2,
      'TECH30': 0.3
    };

    if (promoCodes[code]) {
      this.promoDiscount = store.getCartTotal() * promoCodes[code];
      store.showToast(`✓ Promo code "${code}" applied!`, 'success');
      promoInput.value = '';
      this.updateSummary();
    } else {
      store.showToast('✗ Invalid promo code', 'error');
    }
  }
}

const cartPage = new CartPage();
