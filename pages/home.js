/* ═══════════════════════════════════════════════════════════
   HOME PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Wait for store to be initialized
  if (typeof store !== 'undefined') {
    populateProducts();
    setupNewsletter();
  } else {
    // Fallback: try again after a short delay
    setTimeout(() => {
      if (typeof store !== 'undefined') {
        populateProducts();
        setupNewsletter();
      }
    }, 100);
  }
});

function populateProducts() {
  // Featured Products (first 4)
  const featuredContainer = document.getElementById('featured-products');
  if (featuredContainer) {
    const featured = store.products.slice(0, 4);
    featuredContainer.innerHTML = featured.map(p => store.createProductCard(p)).join('');
  }

  // Best Sellers (products 1, 2, 3, 5)
  const bestSellersContainer = document.getElementById('best-sellers');
  if (bestSellersContainer) {
    const bestSellers = [store.products[0], store.products[1], store.products[2], store.products[4]];
    bestSellersContainer.innerHTML = bestSellers.map(p => store.createProductCard(p)).join('');
  }

  // New Arrivals (products 2, 3, 9, 10)
  const newArrivalsContainer = document.getElementById('new-arrivals');
  if (newArrivalsContainer) {
    const newArrivals = [store.products[1], store.products[2], store.products[8], store.products[9]];
    newArrivalsContainer.innerHTML = newArrivals.map(p => store.createProductCard(p)).join('');
  }

  // Trending (products 0, 4, 7, 11)
  const trendingContainer = document.getElementById('trending');
  if (trendingContainer) {
    const trending = [store.products[0], store.products[4], store.products[6], store.products[11]];
    trendingContainer.innerHTML = trending.map(p => store.createProductCard(p)).join('');
  }
}

function setupNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      if (email) {
        store.showToast('✓ Thanks for subscribing!', 'success');
        form.reset();
      }
    });
  }
}
