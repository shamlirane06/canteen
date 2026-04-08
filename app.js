// ==========================================
// DUMMY DATA
// ==========================================
const menuItems = [
  { id: 1, name: "Spicy Paneer Tikka Wrap", price: 120, category: "snacks", veg: true, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80" },
  { id: 2, name: "Chicken Biryani", price: 180, category: "lunch", veg: false, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80" },
  { id: 3, name: "Masala Dosa", price: 80, category: "breakfast", veg: true, img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&q=80" },
  { id: 4, name: "Cold Coffee", price: 60, category: "beverages", veg: true, img: "https://images.unsplash.com/photo-1461023058943-0708ce15164e?w=500&q=80" },
  { id: 5, name: "Veggie Burger", price: 90, category: "snacks", veg: true, img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500&q=80" },
  { id: 6, name: "Egg Fried Rice", price: 110, category: "lunch", veg: false, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80" },
];

let cart = [
  { id: 5, name: "Veggie Burger", price: 90, qty: 2, img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500&q=80" },
  { id: 4, name: "Cold Coffee", price: 60, qty: 1, img: "https://images.unsplash.com/photo-1461023058943-0708ce15164e?w=500&q=80" },
];

// ==========================================
// NAVIGATION & VIEW SWITCHING
// ==========================================
function hideAllViews() {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
}

function hideAllSubViews(selector) {
  document.querySelectorAll(selector).forEach(el => el.classList.remove('active'));
}

// Navigate at top level (Login, User Main, Admin Main)
function navigateTo(viewId, initialSubviewId = null) {
  showLoading(() => {
    hideAllViews();
    document.getElementById(viewId).classList.add('active');
    
    if (initialSubviewId) {
      if (viewId === 'view-user-main') navigateToUser(initialSubviewId);
      if (viewId === 'view-admin-main') navigateToAdmin(initialSubviewId);
    }
  });
}

// Navigate within User Panel
function navigateToUser(subviewId) {
  hideAllSubViews('.user-subview');
  document.getElementById(subviewId).classList.add('active');
  window.scrollTo(0, 0);
  
  if (subviewId === 'subview-home' || subviewId === 'subview-menu') {
    renderMenu(subviewId === 'subview-home' ? 'home-food-grid' : 'full-food-grid', subviewId === 'subview-home' ? 4 : menuItems.length);
  } else if (subviewId === 'subview-cart') {
    renderCart();
  }
}

// Navigate within Admin Panel
function navigateToAdmin(subviewId) {
  hideAllSubViews('.admin-subview');
  document.getElementById(subviewId).classList.add('active');
  
  // Update sidebar active state
  document.querySelectorAll('.admin-nav-link').forEach(link => link.classList.remove('active'));
  const activeBtn = Array.from(document.querySelectorAll('.admin-nav-link')).find(btn => btn.getAttribute('onclick').includes(subviewId));
  if (activeBtn) activeBtn.classList.add('active');

  // Update header title
  const titles = {
    'subview-admin-dashboard': 'Dashboard',
    'subview-admin-orders': 'Manage Orders',
    'subview-admin-menu': 'Manage Menu',
    'subview-admin-users': 'Users',
    'subview-admin-reports': 'Analytics & Reports'
  };
  document.getElementById('admin-page-title').innerText = titles[subviewId] || 'Admin';
}

// ==========================================
// UI HELPERS (Toasts, Loading)
// ==========================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'ph-info';
  if (type === 'success') icon = 'ph-check-circle';
  if (type === 'error') icon = 'ph-warning-circle';
  if (type === 'warning') icon = 'ph-warning';

  toast.innerHTML = `<i class="ph ${icon} text-lg"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showLoading(callback) {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.remove('hidden');
  setTimeout(() => {
    overlay.classList.add('hidden');
    if (callback) callback();
  }, 400); // simulate network delay
}

// ==========================================
// AUTHENTICATION
// ==========================================
function switchLoginTab(tab) {
  const btns = document.querySelectorAll('.tab-btn');
  btns[0].classList.toggle('active', tab === 'login');
  btns[1].classList.toggle('active', tab === 'signup');
  const btn = document.querySelector('#login-form .btn-primary');
  btn.innerText = tab === 'login' ? 'Login' : 'Sign Up';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  if(email.includes('admin')) {
    showToast('Logged in as Admin', 'success');
    navigateTo('view-admin-main', 'subview-admin-dashboard');
  } else {
    showToast('Login successful!', 'success');
    navigateTo('view-user-main', 'subview-home');
  }
}

function logout() {
  showToast('Logged out successfully');
  navigateTo('view-login');
  document.getElementById('login-form').reset();
}

// ==========================================
// RENDERERS
// ==========================================
function renderMenu(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  const items = menuItems.slice(0, limit);
  
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'food-card glass-panel';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="food-img placeholder-image">
      <div class="food-info">
        <div class="food-meta">
          <span style="text-transform: capitalize;">${item.category}</span>
          <span class="veg-badge ${item.veg ? 'veg' : 'non-veg'}" title="${item.veg ? 'Veg' : 'Non-Veg'}"></span>
        </div>
        <h4>${item.name}</h4>
        <div class="food-price-row">
          <span class="food-price">₹${item.price}</span>
          <button class="icon-btn primary" onclick="addToCart(${item.id})">
            <i class="ph ph-plus"></i>
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function addToCart(id) {
  showToast('Added to cart!', 'success');
  // Update badge logic could go here
  const badge = document.querySelector('.cart-badge');
  badge.innerText = parseInt(badge.innerText) + 1;
  badge.style.transform = 'scale(1.2)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  if(!container) return;
  container.innerHTML = '';

  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item glass-panel';
    row.innerHTML = `
      <img src="${item.img}" class="cart-item-img placeholder-image">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="text-sm">₹${item.price}</div>
      </div>
      <div class="quantity-control">
        <button class="qty-btn" onclick="updateQty(${index}, -1)"><i class="ph ph-minus"></i></button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${index}, 1)"><i class="ph ph-plus"></i></button>
      </div>
      <div style="font-weight: 600; min-width: 60px; text-align: right;">
        ₹${item.price * item.qty}
      </div>
    `;
    container.appendChild(row);
  });
}

function updateQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  renderCart();
  
  const totalQty = cart.reduce((acc, curr) => acc + curr.qty, 0);
  document.querySelector('.cart-badge').innerText = totalQty;
}

function placeOrder() {
  showLoading(() => {
    showToast('Payment Successful! Order placed.', 'success');
    document.querySelector('.cart-badge').innerText = '0';
    cart = [];
    navigateToUser('subview-tracking');
  });
}

// Payment Option Changes
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    const qrBox = document.getElementById('qr-payment-box');
    if (e.target.value === 'upi') {
      qrBox.style.display = 'block';
    } else {
      qrBox.style.display = 'none';
    }
  });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // We start at login
    // For fast testing you can change this to 'view-user-main' or 'view-admin-main'
});
