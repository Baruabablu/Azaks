/* ═══════════════════════════════════════════════════════════
   PRODUCTS PAGE LOGIC
   ═══════════════════════════════════════════════════════════ */

let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

document.addEventListener('DOMContentLoaded', () => {
  // Wait for store to be initialized
  if (typeof store !== 'undefined') {
    initProductsPage();
  } else {
    setTimeout(() => {
      if (typeof store !== 'undefined') {
        initProductsPage();
      }
    }, 100);
  }
});

function initProductsPage() {
  filteredProducts = [...store.products];
  renderProducts();
  setupFilters();
  setupSort();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // Get products for current page
  const start = (currentPage - 1) * productsPerPage;
  const end = start + productsPerPage;
  const paginatedProducts = filteredProducts.slice(start, end);

  // Render products
  grid.innerHTML = paginatedProducts.map(p => store.createProductCard(p)).join('');

  // Update results count
  const resultsCount = document.getElementById('results-count');
  if (resultsCount) {
    resultsCount.textContent = `Showing ${filteredProducts.length} products`;
  }

  // Render pagination
  renderPagination();
}

function renderPagination() {
  const paginationContainer = document.getElementById('pagination');
  if (!paginationContainer) return;

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let html = '<div class="pagination-buttons">';

  // Previous button
  if (currentPage > 1) {
    html += `<button class="pagination-btn" onclick="goToPage(${currentPage - 1})">← Previous</button>`;
  }

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === currentPage) {
      html += `<button class="pagination-btn active">${i}</button>`;
    } else {
      html += `<button class="pagination-btn" onclick="goToPage(${i})">${i}</button>`;
    }
  }

  // Next button
  if (currentPage < totalPages) {
    html += `<button class="pagination-btn" onclick="goToPage(${currentPage + 1})">Next →</button>`;
  }

  html += '</div>';
  paginationContainer.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  renderProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupFilters() {
  const categoryFilters = document.querySelectorAll('.category-filter');
  const ratingFilters = document.querySelectorAll('.rating-filter');
  const resetBtn = document.getElementById('reset-filters');
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');

  // Category filter
  categoryFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // Rating filter
  ratingFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // Price filter
  if (priceMin && priceMax) {
    priceMin.addEventListener('input', applyFilters);
    priceMax.addEventListener('input', applyFilters);
  }

  // Reset filters
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      categoryFilters.forEach(f => f.checked = f.value === 'all');
      ratingFilters.forEach(f => f.checked = false);
      if (priceMin) priceMin.value = '0';
      if (priceMax) priceMax.value = '2000';
      applyFilters();
    });
  }
}

function applyFilters() {
  const categoryFilters = document.querySelectorAll('.category-filter:checked');
  const ratingFilters = document.querySelectorAll('.rating-filter:checked');
  const priceMin = parseFloat(document.getElementById('price-min')?.value || 0);
  const priceMax = parseFloat(document.getElementById('price-max')?.value || 2000);

  // Get selected categories
  const selectedCategories = Array.from(categoryFilters).map(f => f.value);
  const hasAllCategories = selectedCategories.includes('all');

  // Apply filters
  filteredProducts = store.products.filter(product => {
    // Category filter
    const categoryMatch = hasAllCategories || selectedCategories.includes(product.category);

    // Price filter
    const priceMatch = product.price >= priceMin && product.price <= priceMax;

    // Rating filter
    let ratingMatch = ratingFilters.length === 0;
    if (!ratingMatch) {
      ratingFilters.forEach(f => {
        const minRating = parseInt(f.value);
        if (product.rating >= minRating) {
          ratingMatch = true;
        }
      });
    }

    return categoryMatch && priceMatch && ratingMatch;
  });

  currentPage = 1;
  renderProducts();
}

function setupSort() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    const sortValue = e.target.value;

    switch (sortValue) {
      case 'price-low':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filteredProducts.sort((a, b) => b.id - a.id);
        break;
      default:
        // Sort by default (original order)
        filteredProducts = [...store.products];
    }

    currentPage = 1;
    renderProducts();
  });
}
