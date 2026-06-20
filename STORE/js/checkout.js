/* ═══════════════════════════════════════════════════════════
   CHECKOUT PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

class CheckoutPage {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 3;
    this.formData = {};
    this.init();
  }

  init() {
    this.renderOrderSummary();
    this.setupEventListeners();
    this.updateProgress();
  }

  setupEventListeners() {
    document.getElementById('next-btn').addEventListener('click', (e) => {
      e.preventDefault();
      this.goToNextStep();
    });

    document.getElementById('prev-btn').addEventListener('click', (e) => {
      e.preventDefault();
      this.goToPrevStep();
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.submitOrder();
    });

    // Payment method change
    document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.handlePaymentMethodChange(e.target.value);
      });
    });
  }

  goToNextStep() {
    if (this.validateCurrentStep()) {
      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        this.updateStepDisplay();
        this.updateProgress();
      }
    }
  }

  goToPrevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStepDisplay();
      this.updateProgress();
    }
  }

  validateCurrentStep() {
    const form = document.getElementById('checkout-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (input.closest(`#${this.getStepSectionId()}`)) {
        if (!input.value.trim()) {
          this.showError(input, 'This field is required');
          isValid = false;
        } else {
          this.clearError(input);
        }
      }
    });

    return isValid;
  }

  getStepSectionId() {
    const steps = ['shipping-section', 'payment-section', 'review-section'];
    return steps[this.currentStep - 1];
  }

  updateStepDisplay() {
    document.getElementById('shipping-section').style.display = this.currentStep === 1 ? 'block' : 'none';
    document.getElementById('payment-section').style.display = this.currentStep === 2 ? 'block' : 'none';
    document.getElementById('review-section').style.display = this.currentStep === 3 ? 'block' : 'none';

    // Update buttons
    document.getElementById('prev-btn').style.display = this.currentStep > 1 ? 'block' : 'none';
    document.getElementById('next-btn').style.display = this.currentStep < this.totalSteps ? 'block' : 'none';
    document.getElementById('submit-btn').style.display = this.currentStep === this.totalSteps ? 'block' : 'none';

    if (this.currentStep === this.totalSteps) {
      this.displayReview();
    }
  }

  updateProgress() {
    document.querySelectorAll('.step').forEach((el, idx) => {
      el.classList.toggle('active', idx + 1 <= this.currentStep);
    });
  }

  displayReview() {
    const formData = new FormData(document.getElementById('checkout-form'));
    const shipping = `
      ${formData.get('firstName')} ${formData.get('lastName')}<br>
      ${formData.get('address')}<br>
      ${formData.get('city')}, ${formData.get('state')} ${formData.get('postal')}<br>
      ${formData.get('country')}<br>
      Phone: ${formData.get('phone')}<br>
      Email: ${formData.get('email')}
    `;
    document.getElementById('review-shipping').innerHTML = shipping;

    const items = store.cart.map(item => `
      <div class="order-item">
        <span>${item.name}</span>
        <span class="order-item-qty">Qty: ${item.quantity}</span>
        <span class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('');
    document.getElementById('review-items').innerHTML = items;
  }

  renderOrderSummary() {
    const subtotal = store.getCartTotal();
    const shippingMethod = document.querySelector('input[name="shipping"]:checked')?.value || 'standard';
    const shipping = { standard: 9.99, express: 24.99, overnight: 49.99 }[shippingMethod];
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const itemsHTML = store.cart.map(item => `
      <div class="order-item">
        <span>${item.name} x${item.quantity}</span>
        <span class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('');

    document.getElementById('checkout-items').innerHTML = itemsHTML;
    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;

    // Update shipping options
    document.querySelectorAll('input[name="shipping"]').forEach(radio => {
      radio.addEventListener('change', () => this.renderOrderSummary());
    });
  }

  handlePaymentMethodChange(method) {
    document.querySelectorAll('.payment-form').forEach(form => {
      form.style.display = 'none';
    });
    
    if (method === 'card') {
      document.getElementById('card-payment').style.display = 'block';
    }
  }

  showError(input, message) {
    input.classList.add('error');
    const errorMsg = input.parentElement.querySelector('.error-msg');
    if (errorMsg) {
      errorMsg.textContent = message;
      errorMsg.classList.add('show');
    }
  }

  clearError(input) {
    input.classList.remove('error');
    const errorMsg = input.parentElement.querySelector('.error-msg');
    if (errorMsg) {
      errorMsg.classList.remove('show');
    }
  }

  submitOrder() {
    if (!document.getElementById('terms').checked) {
      store.showToast('Please agree to the Terms & Conditions', 'error');
      return;
    }

    // Store order data
    const formData = new FormData(document.getElementById('checkout-form'));
    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      items: store.cart,
      total: store.getCartTotal(),
      shipping: 9.99,
      customer: {
        name: `${formData.get('firstName')} ${formData.get('lastName')}`,
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        postal: formData.get('postal'),
        country: formData.get('country')
      }
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    store.cart = [];
    store.saveCart();

    // Redirect to success page
    window.location.href = `order-success.html?order=${order.id}`;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  if (typeof store !== 'undefined') {
    const checkoutPage = new CheckoutPage();
  } else {
    // Fallback if store isn't initialized yet
    setTimeout(() => {
      const checkoutPage = new CheckoutPage();
    }, 100);
  }
});
