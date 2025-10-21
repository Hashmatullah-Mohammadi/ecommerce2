// ===========================
// GLOBAL VARIABLES
// ===========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentFilter = 'all';
let displayedProducts = 12;

// ===========================
// PRODUCT DATA
// ===========================
const products = [
    {
        id: 1,
        name: 'Ultra Slim Clear Case',
        category: 'clear',
        price: 29.99,
        oldPrice: 39.99,
        rating: 4.5,
        reviews: 234,
        badge: 'New',
        image: './assets/images/clear.jpg'
    },
    {
        id: 2,
        name: 'Premium Leather Case',
        category: 'leather',
        price: 49.99,
        oldPrice: 69.99,
        rating: 5,
        reviews: 189,
        badge: 'Hot',
        image: './assets/images/leather.jpeg'
    },
    {
        id: 3,
        name: 'Military Grade Rugged',
        category: 'rugged',
        price: 39.99,
        oldPrice: 54.99,
        rating: 4.8,
        reviews: 456,
        badge: 'Bestseller',
        image: './assets/images/military.webp'
    },
    {
        id: 4,
        name: 'Magnetic Wallet Case',
        category: 'premium',
        price: 59.99,
        oldPrice: 79.99,
        rating: 4.7,
        reviews: 312,
        badge: 'Premium',
        image: './assets/images/magnet wallet.webp'
    },
    {
        id: 5,
        name: 'Crystal Clear Hybrid',
        category: 'clear',
        price: 34.99,
        oldPrice: 44.99,
        rating: 4.6,
        reviews: 278,
        badge: null,
        image: './assets/images/transparent.webp'
    },
    {
        id: 6,
        name: 'Shockproof Armor Case',
        category: 'rugged',
        price: 44.99,
        oldPrice: 59.99,
        rating: 4.9,
        reviews: 523,
        badge: 'Bestseller',
        image: './assets/images/shockproof.jpg'
    },
    {
        id: 7,
        name: 'Genuine Leather Folio',
        category: 'leather',
        price: 64.99,
        oldPrice: 89.99,
        rating: 4.8,
        reviews: 167,
        badge: 'Premium',
        image: './assets/images/leather flip.jpg'
    },
    {
        id: 8,
        name: 'Minimalist Thin Case',
        category: 'premium',
        price: 24.99,
        oldPrice: 34.99,
        rating: 4.4,
        reviews: 445,
        badge: null,
        image: './assets/images/minimalist.webp'
    },
    {
        id: 9,
        name: 'Transparent MagSafe Case',
        category: 'clear',
        price: 39.99,
        oldPrice: 49.99,
        rating: 4.7,
        reviews: 356,
        badge: 'New',
        image: './assets/images/magsafe clear.webp'
    },
    {
        id: 10,
        name: 'Heavy Duty Protection',
        category: 'rugged',
        price: 54.99,
        oldPrice: 74.99,
        rating: 5,
        reviews: 612,
        badge: 'Hot',
        image: './assets/images/heavy duty.jpg'
    },
    {
        id: 11,
        name: 'Luxury Carbon Fiber',
        category: 'premium',
        price: 69.99,
        oldPrice: 94.99,
        rating: 4.9,
        reviews: 289,
        badge: 'Premium',
        image: './assets/images/carbon luxury.webp'
    },
    {
        id: 12,
        name: 'Vintage Leather Flip',
        category: 'leather',
        price: 54.99,
        oldPrice: 74.99,
        rating: 4.6,
        reviews: 198,
        badge: null,
        image: './assets/images/vintage.jpg'
    },
    {
        id: 13,
        name: 'Anti-Slip Grip Case',
        category: 'rugged',
        price: 32.99,
        oldPrice: 42.99,
        rating: 4.5,
        reviews: 387,
        badge: null,
        image: './assets/images/military.webp'
    },
    {
        id: 14,
        name: 'Eco-Friendly Biodegradable',
        category: 'premium',
        price: 44.99,
        oldPrice: 59.99,
        rating: 4.8,
        reviews: 267,
        badge: 'Eco',
        image: './assets/images/clear.jpg'
    },
    {
        id: 15,
        name: 'Glitter Sparkle Case',
        category: 'premium',
        price: 27.99,
        oldPrice: 37.99,
        rating: 4.3,
        reviews: 534,
        badge: 'Trending',
        image: './assets/images/transparent.webp'
    },
    {
        id: 16,
        name: 'Ultra Clear Glass Case',
        category: 'clear',
        price: 42.99,
        oldPrice: 57.99,
        rating: 4.7,
        reviews: 423,
        badge: 'New',
        image: './assets/images/magsafe clear.webp'
    }
];

// ===========================
// INITIALIZATION
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    loadComponents();
    renderProducts();
    updateCartUI();
    setupEventListeners();
    setupScrollToTop();
});

// ===========================
// LOAD HEADER & FOOTER
// ===========================
function loadComponents() {
    // Load Header
    fetch('./components/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header').innerHTML = data;
        })
        .catch(error => console.error('Error loading header:', error));

    // Load Footer
    fetch('./components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        })
        .catch(error => console.error('Error loading footer:', error));
}

// ===========================
// PRODUCT RENDERING
// ===========================
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (!productsGrid) return;

    // Filter products
    let filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);

    // Get products to display
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    // Clear grid
    productsGrid.innerHTML = '';

    // Render products
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.innerHTML += productCard;
    });

    // Show/hide load more button
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredProducts.length > displayedProducts ? 'inline-block' : 'none';
    }
}

function createProductCard(product) {
    const stars = generateStars(product.rating);
    const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

    return `
        <div class="product-card" data-category="${product.category}">
            ${badge}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="action-btn" onclick="toggleWishlistItem(${product.id})" title="Add to Wishlist">❤️</button>
                    <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">👁️</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    <span class="old-price">$${product.oldPrice.toFixed(2)}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    🛒 Add to Cart
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    if (hasHalfStar) {
        stars += '⭐';
    }
    return stars;
}

// ===========================
// FILTER FUNCTIONALITY
// ===========================
function setupEventListeners() {
    // Filter buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-btn')) {
            // Remove active class from all buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            e.target.classList.add('active');
            
            // Set filter and render
            currentFilter = e.target.dataset.filter;
            displayedProducts = 12;
            renderProducts();
        }
    });

    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            displayedProducts += 8;
            renderProducts();
        });
    }
}

// ===========================
// CART FUNCTIONALITY
// ===========================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showNotification('✅ Added to cart!');
    toggleCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            `).join('');
        }
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function checkout() {
    if (cart.length === 0) {
        showNotification('⚠️ Your cart is empty!');
        return;
    }
    showNotification('🎉 Proceeding to checkout...');
    // Add checkout logic here
}

// ===========================
// WISHLIST FUNCTIONALITY
// ===========================
function toggleWishlistItem(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('💔 Removed from wishlist');
    } else {
        wishlist.push(productId);
        showNotification('❤️ Added to wishlist!');
    }
    
    saveWishlist();
    updateWishlistUI();
}

function updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function toggleWishlist() {
    showNotification('❤️ Wishlist feature coming soon!');
}

// ===========================
// SEARCH FUNCTIONALITY
// ===========================
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        showNotification('⚠️ Please enter a search term');
        return;
    }
    
    showNotification(`🔍 Searching for "${searchTerm}"...`);
    // Add search logic here
}

// ===========================
// MOBILE MENU
// ===========================
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// ===========================
// UTILITY FUNCTIONS
// ===========================
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`👁️ Quick view for ${product.name}`);
        // Add quick view modal logic here
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showNotification(`✅ Subscribed with ${email}!`);
    event.target.reset();
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #1f2937;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize wishlist count
updateWishlistUI();

// ===========================
// SCROLL TO TOP FUNCTIONALITY
// ===========================
function setupScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===========================
// ENHANCED SEARCH WITH ENTER KEY
// ===========================
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && document.activeElement === searchInput) {
            searchProducts();
        }
    }
});

// ===========================
// CONTACT FORM HANDLER
// ===========================
function handleContactForm(event) {
    event.preventDefault();
    showNotification('✉️ Thank you! We\'ll get back to you soon.');
    event.target.reset();
}

// ===========================
// SMOOTH SCROLL FOR NAV LINKS
// ===========================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Remove active class from all nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to clicked link
            e.target.classList.add('active');
            
            // Smooth scroll to section
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});