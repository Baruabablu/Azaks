/* ═══════════════════════════════════════════════════════════
   PRODUCT DETAILS PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

class ProductDetails {
  constructor() {
    this.product = null;
    this.products = store.products;
    this.quantity = 1;
    this.init();
  }

  init() {
    this.loadProduct();
    this.setupEventListeners();
    this.loadRelatedProducts();
  }

  loadProduct() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));
    
    this.product = this.products.find(p => p.id === productId);
    
    if (!this.product) {
      window.location.href = 'products.html';
      return;
    }

    this.displayProduct();
  }

  displayProduct() {
    const discount = store.getDiscount(this.product.original_price, this.product.price);
    
    document.getElementById('breadcrumb-product').textContent = this.product.name;
    document.getElementById('product-name').textContent = this.product.name;
    document.getElementById('product-rating').textContent = this.product.rating;
    document.getElementById('product-reviews').textContent = this.product.reviews;
    document.getElementById('price-current').textContent = `$${this.product.price.toFixed(2)}`;
    document.getElementById('price-original').textContent = `$${this.product.original_price.toFixed(2)}`;
    document.getElementById('discount-badge').textContent = `-${discount}%`;
    document.getElementById('savings-text').textContent = `Save $${(this.product.original_price - this.product.price).toFixed(2)} on this item`;
    document.getElementById('main-image').src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='500'%3E%3Crect fill='%23F3F4F6' width='500' height='500'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='120' fill='%239CA3AF'%3E${this.product.icon}%3C/text%3E%3C/svg%3E`;
    
    if (this.product.badge) {
      const badgeEl = document.getElementById('badge');
      badgeEl.textContent = this.product.badge;
      badgeEl.className = `badge badge-${store.getBadgeClass(this.product.badge)}`;
    }

    document.getElementById('product-description').textContent = 'Premium quality product with excellent features and specifications. Built with latest technology for optimal performance.';
    
    this.displaySpecifications();
    this.displayReviews();
  }

  displaySpecifications() {
    const specs = [
      { label: 'Category', value: this.product.category },
      { label: 'Rating', value: `${this.product.rating} ⭐` },
      { label: 'Reviews', value: `${this.product.reviews} reviews` },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: '2 Years' },
      { label: 'Shipping', value: 'Free' }
    ];

    const specsList = document.getElementById('specs-list');
    specsList.innerHTML = specs.map(spec => `
      <li>
        <span>${spec.label}</span>
        <span>${spec.value}</span>
      </li>
    `).join('');
  }

  displayReviews() {
    const reviews = [
      { author: 'John Doe', text: 'Excellent product! Highly recommended.', rating: 5 },
      { author: 'Jane Smith', text: 'Great quality and fast delivery.', rating: 5 },
      { author: 'Mike Johnson', text: 'Very satisfied with my purchase.', rating: 4 }
    ];

    const reviewsGrid = document.getElementById('reviews-grid');
    reviewsGrid.innerHTML = reviews.map((review, idx) => `
      <div class="review-card">
        <div class="review-header">
          <div>
            <div class="review-author">${review.author}</div>
            <div class="review-date">2 weeks ago</div>
          </div>
          <div>${'⭐'.repeat(review.rating)}</div>
        </div>
        <div class="review-text">"${review.text}"</div>
      </div>
    `).join('');
  }

  loadRelatedProducts() {
    const related = this.products
      .filter(p => p.category === this.product.category && p.id !== this.product.id)
      .slice(0, 4);

    const grid = document.getElementById('related-products-grid');
    grid.innerHTML = related.map(product => store.createProductCard(product)).join('');
  }

  setupEventListeners() {
    document.getElementById('qty-decrease').addEventListener('click', () => this.updateQuantity(-1));
    document.getElementById('qty-increase').addEventListener('click', () => this.updateQuantity(1));
    document.getElementById('quantity').addEventListener('change', (e) => {
      this.quantity = Math.max(1, parseInt(e.target.value) || 1);
      document.getElementById('quantity').value = this.quantity;
    });

    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
      store.addToCart(this.product, this.quantity);
      this.quantity = 1;
      document.getElementById('quantity').value = 1;
    });

    document.getElementById('wishlist-btn').addEventListener('click', () => {
      store.showToast('♡ Added to Wishlist', 'success');
    });

    document.getElementById('continue-shopping-btn').addEventListener('click', () => {
      this.toggleCartDrawer();
    });
  }

  updateQuantity(change) {
    this.quantity = Math.max(1, Math.min(10, this.quantity + change));
    document.getElementById('quantity').value = this.quantity;
  }

  toggleCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.toggle('active');
  }
}

// Initialize
const productDetails = new ProductDetails();

// Update cart drawer
document.getElementById('cart-btn').addEventListener('click', () => {
  store.renderCartDrawer();
  document.getElementById('cart-drawer').classList.add('active');
});

document.getElementById('cart-drawer-close').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.remove('active');
});

// Render cart drawer on page load
store.renderCartDrawer();
