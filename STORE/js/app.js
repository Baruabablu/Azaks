/* ═══════════════════════════════════════════════════════════
   MAIN APPLICATION LOGIC
   ═══════════════════════════════════════════════════════════ */

class Store {
  constructor() {
    this.cart = this.loadCart();
    this.products = this.getProducts();
    this.init();
  }

  init() {
    this.setupNavbar();
    this.setupSearch();
    this.setupCart();
    this.updateCartCount();
  }

  // ═══════════════════════════════════════════════════════════
  // PRODUCTS DATA
  // ═══════════════════════════════════════════════════════════

  getProducts() {
    return [
      {
        id: 1,
        name: 'Premium Wireless Headphones',
        category: 'Audio',
        price: 299.99,
        original_price: 399.99,
        rating: 4.8,
        reviews: 256,
        badge: 'Bestseller',
        icon: '🎧'
      },
      {
        id: 2,
        name: 'UltraBook Pro 15"',
        category: 'Laptops',
        price: 1299.99,
        original_price: 1699.99,
        rating: 4.9,
        reviews: 189,
        badge: 'New',
        icon: '💻'
      },
      {
        id: 3,
        name: 'Smartphone Max 2024',
        category: 'Smartphones',
        price: 899.99,
        original_price: 999.99,
        rating: 4.7,
        reviews: 412,
        badge: 'Popular',
        icon: '📱'
      },
      {
        id: 4,
        name: 'Smart Watch Pro',
        category: 'Wearables',
        price: 399.99,
        original_price: 499.99,
        rating: 4.6,
        reviews: 178,
        badge: null,
        icon: '⌚'
      },
      {
        id: 5,
        name: 'Ultra Gaming Keyboard',
        category: 'Accessories',
        price: 199.99,
        original_price: 299.99,
        rating: 4.5,
        reviews: 234,
        badge: 'Sale',
        icon: '⌨️'
      },
      {
        id: 6,
        name: 'Professional Camera',
        category: 'Photography',
        price: 1499.99,
        original_price: 1999.99,
        rating: 4.9,
        reviews: 145,
        badge: 'Premium',
        icon: '📷'
      },
      {
        id: 7,
        name: '4K Monitor 32"',
        category: 'Monitors',
        price: 599.99,
        original_price: 799.99,
        rating: 4.7,
        reviews: 156,
        badge: null,
        icon: '🖥️'
      },
      {
        id: 8,
        name: 'Portable Speaker Max',
        category: 'Audio',
        price: 149.99,
        original_price: 199.99,
        rating: 4.6,
        reviews: 289,
        badge: 'Hot',
        icon: '🔊'
      },
      {
        id: 9,
        name: 'Wireless Mouse Pro',
        category: 'Accessories',
        price: 79.99,
        original_price: 129.99,
        rating: 4.5,
        reviews: 312,
        badge: null,
        icon: '🖱️'
      },
      {
        id: 10,
        name: 'Tablet Ultra 12"',
        category: 'Tablets',
        price: 749.99,
        original_price: 899.99,
        rating: 4.8,
        reviews: 201,
        badge: 'New',
        icon: '📋'
      },
      {
        id: 11,
        name: 'USB-C Hub Pro',
        category: 'Accessories',
        price: 89.99,
        original_price: 129.99,
        rating: 4.6,
        reviews: 178,
        badge: null,
        icon: '🔌'
      },
      {
        id: 12,
        name: '10000mAh Power Bank',
        category: 'Accessories',
        price: 49.99,
        original_price: 79.99,
        rating: 4.7,
        reviews: 423,
        badge: 'Popular',
        icon: '🔋'
      }
    ];
  }

  // ═══════════════════════════════════════════════════════════
  // CART MANAGEMENT
  // ═══════════════════════════════════════════════════════════

  loadCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.updateCartCount();
  }

  addToCart(product, quantity = 1) {
    const existing = this.cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({
        ...product,
        quantity: quantity
      });
    }
    
    this.saveCart();
    this.showToast(`✓ Added to cart`, 'success');
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
    }
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  updateCartCount() {
    const badge = document.getElementById('cart-count');
    if (badge) {
      const count = this.getCartCount();
      badge.textContent = count > 0 ? count : '0';
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  // ═══════════════════════════════════════════════════════════
  // NAVBAR FUNCTIONALITY
  // ═══════════════════════════════════════════════════════════

  setupNavbar() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbarNav = document.getElementById('navbar-nav');

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navbarNav.classList.toggle('active');
      });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.navbar-nav-item a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenuBtn) {
          mobileMenuBtn.classList.remove('active');
          navbarNav.classList.remove('active');
        }
      });
    });

    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => this.openCartDrawer());
    }
  }

  // ═══════════════════════════════════════════════════════════
  // SEARCH FUNCTIONALITY
  // ═══════════════════════════════════════════════════════════

  setupSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.getElementById('search-input');

    if (searchBtn && searchOverlay) {
      searchBtn.addEventListener('click', () => {
        searchOverlay.classList.remove('hidden');
        searchInput.focus();
      });

      if (searchClose) {
        searchClose.addEventListener('click', () => {
          searchOverlay.classList.add('hidden');
        });
      }

      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
          searchOverlay.classList.add('hidden');
        }
      });

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          const query = e.target.value.toLowerCase();
          this.performSearch(query);
        });
      }
    }
  }

  performSearch(query) {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer) return;

    if (!query) {
      resultsContainer.innerHTML = '';
      return;
    }

    const results = this.products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );

    resultsContainer.innerHTML = results.map(product => `
      <div class="search-result-item" data-id="${product.id}">
        <div class="search-result-name">${product.icon} ${product.name}</div>
        <div class="search-result-category">${product.category}</div>
        <div class="search-result-price">$${product.price.toFixed(2)}</div>
      </div>
    `).join('');

    // Add click handlers
    resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const productId = item.dataset.id;
        this.goToProduct(productId);
      });
    });
  }

  goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
  }

  // ═══════════════════════════════════════════════════════════
  // CART DRAWER
  // ═══════════════════════════════════════════════════════════

  setupCart() {
    // This is called from cart page if needed
  }

  openCartDrawer() {
    window.location.href = 'cart.html';
  }

  // ═══════════════════════════════════════════════════════════
  // UTILITIES
  // ═══════════════════════════════════════════════════════════

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 100);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  }

  getDiscount(original, current) {
    return Math.round(((original - current) / original) * 100);
  }

  createProductCard(product) {
    const discount = this.getDiscount(product.original_price, product.price);
    const badgeClass = this.getBadgeClass(product.badge);

    return `
      <div class="product-card">
        <div class="product-image">
          ${product.icon}
          ${product.badge ? `<span class="badge product-badge badge-${badgeClass}">${product.badge}</span>` : ''}
        </div>
        <div class="product-content">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
          <div class="product-price">
            <span class="product-price-current">$${product.price.toFixed(2)}</span>
            <span class="product-price-original">$${product.original_price.toFixed(2)}</span>
            <span class="badge badge-success">-${discount}%</span>
          </div>
          <div class="product-actions">
            <button class="btn btn-primary btn-sm" data-id="${product.id}" onclick="store.addToCart(store.products.find(p => p.id === ${product.id}))">
              Add to Cart
            </button>
            <button class="btn btn-secondary btn-sm" onclick="window.location.href='product.html?id=${product.id}'">
              View
            </button>
          </div>
        </div>
      </div>
    `;
  }

  getBadgeClass(badge) {
    const badgeMap = {
      'Bestseller': 'success',
      'New': 'info',
      'Popular': 'primary',
      'Sale': 'warning',
      'Hot': 'error',
      'Premium': 'primary'
    };
    return badgeMap[badge] || 'primary';
  }

  renderCartDrawer() {
    const drawer = document.getElementById('cart-drawer-items');
    if (!drawer) return;

    if (this.cart.length === 0) {
      drawer.innerHTML = '<div style="padding: var(--spacing-xl); text-align: center; color: var(--color-gray-600);">Your cart is empty</div>';
      return;
    }

    drawer.innerHTML = this.cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image">${item.icon}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
          <button class="cart-item-remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');

    drawer.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        this.removeFromCart(id);
        this.renderCartDrawer();
        this.updateCartDrawerSummary();
      });
    });

    this.updateCartDrawerSummary();
  }

  updateCartDrawerSummary() {
    const subtotal = this.getCartTotal();
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shipping;

    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const totalEl = document.getElementById('cart-total');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  }
}

// Initialize store
const store = new Store();

// Toast styles
document.head.insertAdjacentHTML('beforeend', `
  <style>
    .toast {
      position: fixed;
      bottom: -100px;
      right: 20px;
      background: linear-gradient(135deg, var(--color-blue) 0%, var(--color-cyan) 100%);
      color: white;
      padding: var(--spacing-lg) var(--spacing-xl);
      border-radius: 0.5rem;
      box-shadow: var(--shadow-lg);
      z-index: 1000;
      transition: bottom 0.3s ease;
      max-width: 400px;
      word-wrap: break-word;
    }

    .toast.show {
      bottom: 30px;
    }

    .toast-success {
      background: linear-gradient(135deg, var(--color-success) 0%, #059669 100%);
    }

    .toast-error {
      background: linear-gradient(135deg, var(--color-error) 0%, #dc2626 100%);
    }

    .toast-warning {
      background: linear-gradient(135deg, var(--color-warning) 0%, #d97706 100%);
    }

    @media (max-width: 768px) {
      .toast {
        right: 10px;
        left: 10px;
        bottom: -100px;
      }
    }
  </style>
`);
