const PRODUCTS = [
  {
    id: 'solis-essential-hoodie',
    name: 'Essential Heavy Hoodie',
    price: 68,
    category: 'hoodies',
    badge: 'BESTSELLER',
    image: 'assets/prod-1.jpg',
    colors: [
      { name: 'Charcoal', hex: '#494848' },
      { name: 'Warm Sand', hex: '#ECCEA8' },
      { name: 'Dusty Mauve', hex: '#A98585' }
    ]
  },
  {
    id: 'solis-relaxed-crew',
    name: 'Relaxed Sand Sweatshirt',
    price: 54,
    category: 'knitwear',
    badge: 'NEW',
    image: 'assets/prod-2.jpg',
    colors: [
      { name: 'Warm Sand', hex: '#ECCEA8' },
      { name: 'Charcoal', hex: '#494848' },
      { name: 'Amber Gold', hex: '#FF9808' }
    ]
  },
  {
    id: 'solis-utility-overshirt',
    name: 'Structured Utility Overshirt',
    price: 79,
    category: 'outerwear',
    badge: 'STUDIO EDIT',
    image: 'assets/prod-3.jpg',
    colors: [
      { name: 'Charcoal', hex: '#494848' },
      { name: 'Dusty Mauve', hex: '#A98585' },
      { name: 'Warm Sand', hex: '#ECCEA8' }
    ]
  },
  {
    id: 'solis-striped-polo',
    name: 'Mauve & Sand Knit Polo',
    price: 62,
    category: 'knitwear',
    badge: 'LIMITED',
    image: 'assets/prod-4.jpg',
    colors: [
      { name: 'Dusty Mauve', hex: '#A98585' },
      { name: 'Warm Sand', hex: '#ECCEA8' },
      { name: 'Charcoal', hex: '#494848' }
    ]
  },
  {
    id: 'solis-fleece-hoodie',
    name: 'Studio Fleece Hoodie',
    price: 64,
    category: 'hoodies',
    badge: null,
    image: 'assets/cat-hoodies.jpg',
    colors: [
      { name: 'Warm Sand', hex: '#ECCEA8' },
      { name: 'Charcoal', hex: '#494848' }
    ]
  },
  {
    id: 'solis-ribbed-knit',
    name: 'Heavy Ribbed Crew Knit',
    price: 72,
    category: 'knitwear',
    badge: null,
    image: 'assets/cat-knitwear.jpg',
    colors: [
      { name: 'Dusty Mauve', hex: '#A98585' },
      { name: 'Warm Sand', hex: '#ECCEA8' }
    ]
  },
  {
    id: 'solis-boxy-tee',
    name: 'Organic Boxy Heavy Tee',
    price: 38,
    category: 'outerwear',
    badge: 'ESSENTIAL',
    image: 'assets/cat-tees.jpg',
    colors: [
      { name: 'Warm Sand', hex: '#ECCEA8' },
      { name: 'Charcoal', hex: '#494848' }
    ]
  },
  {
    id: 'solis-structured-cap',
    name: 'Matte Twill Studio Cap',
    price: 32,
    category: 'accessories',
    badge: null,
    image: 'assets/cat-accessories.jpg',
    colors: [
      { name: 'Charcoal', hex: '#494848' },
      { name: 'Dusty Mauve', hex: '#A98585' },
      { name: 'Amber Gold', hex: '#FF9808' }
    ]
  }
];

const state = {
  activeCategory: 'all',
  wishlist: new Set(),
  cart: [],
  selectedColors: {}
};

// Initialize default selected colors
PRODUCTS.forEach((p) => {
  state.selectedColors[p.id] = p.colors[0].name;
});

const productsGrid = document.getElementById('productsGrid');
const filterPills = document.querySelectorAll('.filter-pill');
const wishlistCountEl = document.getElementById('wishlistCount');
const cartCountEl = document.getElementById('cartCount');
const drawerCartCountEl = document.getElementById('drawerCartCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const shippingProgressText = document.getElementById('shippingProgressText');
const shippingProgressBar = document.getElementById('shippingProgressBar');
const toastEl = document.getElementById('toast');

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function renderProducts() {
  const filtered =
    state.activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeCategory);

  productsGrid.innerHTML = filtered
    .map((product) => {
      const isWished = state.wishlist.has(product.id);
      const activeColor = state.selectedColors[product.id];
      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <button
              class="wishlist-btn ${isWished ? 'active' : ''}"
              data-action="wishlist"
              data-id="${product.id}"
              aria-label="Toggle wishlist for ${product.name}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <button class="quick-add-btn" data-action="add" data-id="${product.id}">
              + Add to Bag · $${product.price.toFixed(2)}
            </button>
          </div>
          <div class="product-info">
            <div class="product-top-row">
              <h3 class="product-title">${product.name}</h3>
              <span class="product-price">$${product.price.toFixed(2)}</span>
            </div>
            <div class="product-swatches">
              ${product.colors
                .map(
                  (c) => `
                  <button
                    class="swatch ${activeColor === c.name ? 'active' : ''}"
                    style="background-color: ${c.hex};"
                    title="${c.name}"
                    aria-label="Select ${c.name}"
                    data-action="swatch"
                    data-id="${product.id}"
                    data-color="${c.name}"
                  ></button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function setCategoryFilter(category) {
  state.activeCategory = category;
  filterPills.forEach((pill) => {
    const isMatch = pill.dataset.category === category;
    pill.classList.toggle('active', isMatch);
    pill.setAttribute('aria-selected', String(isMatch));
  });
  renderProducts();
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => setCategoryFilter(pill.dataset.category));
});

// Category cards & footer quick filters
document.querySelectorAll('[data-filter-target]').forEach((el) => {
  el.addEventListener('click', () => {
    setCategoryFilter(el.dataset.filterTarget);
    document.getElementById('arrivals').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-footer-filter]').forEach((el) => {
  el.addEventListener('click', () => {
    setCategoryFilter(el.dataset.footerFilter);
  });
});

// Product grid interactions
productsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, id, color } = btn.dataset;

  if (action === 'wishlist') {
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      showToast('Removed from wishlist');
    } else {
      state.wishlist.add(id);
      showToast('Saved to wishlist');
    }
    wishlistCountEl.textContent = state.wishlist.size;
    renderProducts();
  } else if (action === 'swatch') {
    state.selectedColors[id] = color;
    renderProducts();
  } else if (action === 'add') {
    addToCart(id);
  }
});

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const color = state.selectedColors[productId] || product.colors[0].name;

  const existing = state.cart.find((item) => item.id === productId && item.color === color);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, color, qty: 1 });
  }

  updateCartUI();
  showToast(`Added ${product.name} (${color}) to bag`);
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  drawerCartCountEl.textContent = `(${totalQty})`;
  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

  const freeThreshold = 75;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const pct = Math.min(100, (subtotal / freeThreshold) * 100);
  shippingProgressBar.style.width = `${pct}%`;
  shippingProgressText.textContent =
    remaining === 0
      ? 'You unlocked Free Express Shipping!'
      : `Add $${remaining.toFixed(2)} more for Free Express Shipping`;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Your bag is currently empty.<br/>Explore our new arrivals to add pieces.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">${item.color} · $${item.price.toFixed(2)}</div>
          </div>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button data-cart-action="dec" data-idx="${idx}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button data-cart-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-btn" data-cart-action="remove" data-idx="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

cartItemsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cart-action]');
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  const action = btn.dataset.cartAction;

  if (action === 'inc') state.cart[idx].qty += 1;
  if (action === 'dec') {
    state.cart[idx].qty -= 1;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  }
  if (action === 'remove') state.cart.splice(idx, 1);
  updateCartUI();
});

// Cart Drawer Controls
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

function toggleCart(open) {
  cartDrawer.classList.toggle('open', open);
  cartBackdrop.classList.toggle('open', open);
  cartDrawer.setAttribute('aria-hidden', String(!open));
}

document.getElementById('openCartBtn').addEventListener('click', () => toggleCart(true));
document.getElementById('closeCartBtn').addEventListener('click', () => toggleCart(false));
cartBackdrop.addEventListener('click', () => toggleCart(false));

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('Your bag is empty');
    return;
  }
  showToast('Proceeding to secure checkout...');
});

// Search Modal
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    searchResults.innerHTML = `<p style="padding: 1rem; color: var(--color-mauve); text-align: center;">No pieces found for "${query}"</p>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-item">
        <div class="search-result-left">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div style="font-weight: 600; font-size: 0.92rem;">${p.name}</div>
            <div style="font-size: 0.8rem; color: var(--color-mauve);">$${p.price.toFixed(2)}</div>
          </div>
        </div>
        <button class="btn btn-primary" style="padding: 0.45rem 1rem; font-size: 0.8rem;" data-search-add="${p.id}">
          Add
        </button>
      </div>
    `
    )
    .join('');
}

document.getElementById('openSearchBtn').addEventListener('click', () => {
  searchModal.classList.add('open');
  searchModal.setAttribute('aria-hidden', 'false');
  renderSearchResults('');
  setTimeout(() => searchInput.focus(), 60);
});

document.getElementById('closeSearchBtn').addEventListener('click', () => {
  searchModal.classList.remove('open');
  searchModal.setAttribute('aria-hidden', 'true');
});

searchModal.addEventListener('click', (e) => {
  if (e.target === searchModal) {
    searchModal.classList.remove('open');
    searchModal.setAttribute('aria-hidden', 'true');
  }
});

searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
searchResults.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-search-add]');
  if (!btn) return;
  addToCart(btn.dataset.searchAdd);
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Newsletter Form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email) return;
  showToast(`Welcome to SOLIS! Subscribed ${email}`);
  e.target.reset();
});

// Header Scroll Shadow & Active Nav Highlight
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
});

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initial Render
renderProducts();
updateCartUI();
