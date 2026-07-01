// Configurations
const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp Anda (format internasional, tanpa + atau 0 di depan)
const STORE_NAME = "Farmart Grocery";

// Products Database
const products = [
    // Top Saver Today (Hot Deals)
    {
        id: 1,
        name: "Ice-Beck's Beer 350ml x 24 Pieces",
        brand: "Brand Name",
        price: 49.50,
        originalPrice: 55.00,
        rating: 5,
        ratingCount: 12,
        image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&auto=format&fit=crop&q=60", // Beer cans/bottles
        sold: 3040,
        totalStock: 5000,
        category: "frozen-seafoods",
        tag: "top-saver",
        unit: "24 pieces / box"
    },
    {
        id: 2,
        name: "British Beef Mince (10% Fat) 450g",
        brand: "Meat Brand",
        price: 59.50,
        originalPrice: 65.70,
        rating: 4,
        ratingCount: 8,
        image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=500&auto=format&fit=crop&q=60", // Minced beef
        sold: 25,
        totalStock: 120,
        category: "raw-meats",
        tag: "top-saver",
        unit: "450g"
    },
    {
        id: 3,
        name: "Farmart Farmhouse Soft White Bread",
        brand: "Farmart",
        price: 12.70,
        originalPrice: 12.70,
        rating: 5,
        ratingCount: 15,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60", // Bread
        sold: 9,
        totalStock: 20,
        category: "breads-sweets",
        tag: "top-saver",
        unit: "800g"
    },
    {
        id: 4,
        name: "Ice-Beck's Beer 350ml Single Can",
        brand: "Brand Name",
        price: 12.35,
        originalPrice: 15.00,
        rating: 4,
        ratingCount: 6,
        image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=500&auto=format&fit=crop&q=60", // Beer single can
        sold: 62,
        totalStock: 100,
        category: "wines-alcohol",
        tag: "top-saver",
        unit: "350ml"
    },

    // Best Sellers & Just Landing
    {
        id: 5,
        name: "Asia Green Organic Bananas",
        brand: "Brand Name",
        price: 19.25,
        originalPrice: 22.00,
        rating: 5,
        ratingCount: 42,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60", // Bananas
        sold: 120,
        totalStock: 200,
        category: "fruits-vegetables",
        tag: "best-seller",
        unit: "1kg"
    },
    {
        id: 6,
        name: "US Yellow Sweet Watermelon",
        brand: "MartFury",
        price: 15.50,
        originalPrice: 17.00,
        rating: 4,
        ratingCount: 23,
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60", // Watermelon
        sold: 50,
        totalStock: 80,
        category: "fruits-vegetables",
        tag: "best-seller",
        unit: "2kg"
    },
    {
        id: 7,
        name: "Slices Snacks 6 Ready Salted Crisps",
        brand: "Farmart",
        price: 2.50,
        originalPrice: 7.50,
        rating: 3,
        ratingCount: 14,
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d20?w=500&auto=format&fit=crop&q=60", // Potato chips/snacks
        sold: 85,
        totalStock: 100,
        category: "breads-sweets",
        tag: "best-seller",
        unit: "150g"
    },
    {
        id: 8,
        name: "Premium Oatmeal Cookies Superstrong",
        brand: "Farmart",
        price: 25.00,
        originalPrice: 25.00,
        rating: 5,
        ratingCount: 37,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=60", // Oatmeal cookies
        sold: 30,
        totalStock: 150,
        category: "breads-sweets",
        tag: "best-seller",
        unit: "1.6kg"
    },
    {
        id: 9,
        name: "Canned Rice with Tofu & Veggies",
        brand: "Brand Name",
        price: 12.34,
        originalPrice: 15.68,
        rating: 4,
        ratingCount: 19,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60", // Salad bowl/Tofu bowl
        sold: 99,
        totalStock: 120,
        category: "frozen-seafoods",
        tag: "best-seller",
        unit: "1.5kg"
    },
    {
        id: 10,
        name: "Organic Red Fuji Apples",
        brand: "Farmart",
        price: 8.50,
        originalPrice: 10.00,
        rating: 5,
        ratingCount: 52,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=60", // Apples
        sold: 140,
        totalStock: 200,
        category: "fruits-vegetables",
        tag: "just-landing",
        unit: "1kg"
    },
    {
        id: 11,
        name: "Fresh Whole Milk Premium Bottle",
        brand: "Dairy Farm",
        price: 4.20,
        originalPrice: 4.20,
        rating: 5,
        ratingCount: 78,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60", // Milk bottle
        sold: 80,
        totalStock: 100,
        category: "milks-dairies",
        tag: "just-landing",
        unit: "1 Liter"
    },
    {
        id: 12,
        name: "Organic Roasted Coffee Beans",
        brand: "Coffee Lab",
        price: 18.00,
        originalPrice: 22.00,
        rating: 5,
        ratingCount: 29,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop&q=60", // Coffee beans
        sold: 35,
        totalStock: 50,
        category: "coffees-teas",
        tag: "just-landing",
        unit: "500g"
    },
    {
        id: 13,
        name: "Premium Salmon Fillet Portion",
        brand: "Ocean Fresh",
        price: 24.50,
        originalPrice: 29.90,
        rating: 5,
        ratingCount: 16,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60", // Salmon fillet
        sold: 12,
        totalStock: 30,
        category: "frozen-seafoods",
        tag: "just-landing",
        unit: "250g"
    },
    {
        id: 14,
        name: "Healthy Grain Dry Dog Food",
        brand: "PetCare",
        price: 35.00,
        originalPrice: 40.00,
        rating: 4,
        ratingCount: 22,
        image: "https://images.unsplash.com/photo-1589724578502-392feae89886?w=500&auto=format&fit=crop&q=60", // Dog food
        sold: 45,
        totalStock: 80,
        category: "pet-foods",
        tag: "just-landing",
        unit: "5kg"
    }
];

// Cart State
let cart = [];

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    initCountdown();
    renderTopSaverProducts();
    renderFilteredProducts("all", "best-seller");
    setupEventListeners();
    updateCartUI();
});

// Setup All Interactive Event Listeners
function setupEventListeners() {
    // Best Seller / Just Landing Tab switching
    const tabButtons = document.querySelectorAll(".tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabButtons.forEach(b => b.classList.remove("active", "border-amber-500", "text-amber-500"));
            e.currentTarget.classList.add("active", "border-amber-500", "text-amber-500");
            
            const activeTab = e.currentTarget.dataset.tab; // "best-seller" or "just-landing"
            const activeCategory = document.querySelector(".category-filter-btn.active")?.dataset.category || "all";
            
            renderFilteredProducts(activeCategory, activeTab);
        });
    });

    // Category filtering for the tabs
    const categoryFilters = document.querySelectorAll(".category-filter-btn");
    categoryFilters.forEach(btn => {
        btn.addEventListener("click", (e) => {
            categoryFilters.forEach(b => b.classList.remove("active", "bg-amber-500", "text-white"));
            btn.classList.add("active", "bg-amber-500", "text-white");

            const activeTab = document.querySelector(".tab-btn.active")?.dataset.tab || "best-seller";
            const category = btn.dataset.category;

            renderFilteredProducts(category, activeTab);
        });
    });

    // Category card click behavior (scrolls & filters)
    const categoryCards = document.querySelectorAll(".category-card");
    categoryCards.forEach(card => {
        card.addEventListener("click", (e) => {
            const category = e.currentTarget.dataset.category;
            if (!category) return;

            // Scroll to product section
            const productSection = document.getElementById("best-sellers");
            if (productSection) {
                productSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Update sub-category buttons active state
            const targetFilterBtn = document.querySelector(`.category-filter-btn[data-category="${category}"]`);
            if (targetFilterBtn) {
                const categoryFilters = document.querySelectorAll(".category-filter-btn");
                categoryFilters.forEach(b => b.classList.remove("active", "bg-amber-500", "text-white"));
                targetFilterBtn.classList.add("active", "bg-amber-500", "text-white");
            }

            // Render products
            const activeTab = document.querySelector(".tab-btn.active")?.dataset.tab || "best-seller";
            renderFilteredProducts(category, activeTab);
        });
    });

    // Search bar functionality
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            filterProductsBySearch(query);
        });
    }

    // Toggle Cart Drawer / Modal
    const cartToggle = document.getElementById("cart-toggle");
    const cartModal = document.getElementById("cart-modal");
    const closeCart = document.getElementById("close-cart");

    if (cartToggle && cartModal) {
        cartToggle.addEventListener("click", () => {
            cartModal.classList.toggle("hidden");
        });
    }
    if (closeCart && cartModal) {
        closeCart.addEventListener("click", () => {
            cartModal.classList.add("hidden");
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
}

// Countdown Timer Logic
function initCountdown() {
    const countdownEl = document.getElementById("countdown");
    if (!countdownEl) return;

    // Set countdown end date to 2 days from now
    let countdownDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000);

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            countdownEl.innerHTML = "EXPIRED";
            clearInterval(timerInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownEl.innerHTML = `
            <span class="bg-rose-600 text-white font-bold px-2 py-1 rounded shadow-sm">${String(days).padStart(2, '0')}d</span> :
            <span class="bg-rose-600 text-white font-bold px-2 py-1 rounded shadow-sm">${String(hours).padStart(2, '0')}h</span> :
            <span class="bg-rose-600 text-white font-bold px-2 py-1 rounded shadow-sm">${String(minutes).padStart(2, '0')}m</span> :
            <span class="bg-rose-600 text-white font-bold px-2 py-1 rounded shadow-sm">${String(seconds).padStart(2, '0')}s</span>
        `;
    };

    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
}

// Render Top Saver Today Products
function renderTopSaverProducts() {
    const container = document.getElementById("top-saver-container");
    if (!container) return;

    const topSavers = products.filter(p => p.tag === "top-saver");
    container.innerHTML = topSavers.map(p => {
        const percentageSold = Math.round((p.sold / p.totalStock) * 100);
        const hasDiscount = p.originalPrice > p.price;
        const discountBadge = hasDiscount 
            ? `<span class="absolute top-2 left-2 bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full z-10 pulse-badge">-${Math.round((1 - p.price / p.originalPrice) * 100)}%</span>` 
            : '';

        return `
            <div class="product-card border border-slate-100 rounded-2xl bg-white p-4 relative flex flex-col justify-between group overflow-hidden">
                ${discountBadge}
                <div>
                    <div class="relative overflow-hidden rounded-xl bg-slate-50 h-44 mb-3 flex items-center justify-center">
                        <img src="${p.image}" alt="${p.name}" class="object-cover h-full w-full group-hover:scale-105 transition-smooth duration-500">
                    </div>
                    <div class="text-xs text-slate-400 font-medium mb-1">${p.brand}</div>
                    <h3 class="font-heading text-sm font-semibold text-slate-800 hover:text-amber-500 transition-colors mb-1 line-clamp-2 min-h-[40px] cursor-pointer" onclick="buyNowSingle(${p.id})">
                        ${p.name}
                    </h3>
                    <div class="flex items-center gap-1 mb-2">
                        <div class="flex text-amber-400 text-xs">
                            ${Array.from({length: 5}, (_, i) => `<i class="${i < p.rating ? 'fa-solid' : 'fa-regular'} fa-star"></i>`).join('')}
                        </div>
                        <span class="text-[10px] text-slate-400">(${p.ratingCount})</span>
                    </div>
                    <div class="flex items-baseline gap-2 mb-3">
                        <span class="text-base font-bold text-amber-500 font-heading">$${p.price.toFixed(2)}</span>
                        ${hasDiscount ? `<span class="text-xs text-slate-400 line-through">$${p.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                </div>
                <div>
                    <!-- Stock Progress Bar -->
                    <div class="mb-4">
                        <div class="flex justify-between text-[11px] text-slate-500 mb-1">
                            <span>Sold: <strong class="text-slate-800 font-semibold">${p.sold}</strong></span>
                            <span>Stock: <strong class="text-slate-800 font-semibold">${p.totalStock}</strong></span>
                        </div>
                        <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div class="bg-amber-400 h-full rounded-full" style="width: ${percentageSold}%"></div>
                        </div>
                    </div>
                    <!-- Actions -->
                    <div class="grid grid-cols-5 gap-2">
                        <button onclick="addToCart(${p.id})" class="col-span-1 border border-slate-200 hover:border-amber-400 hover:bg-amber-50 rounded-xl py-2 flex items-center justify-center transition-smooth" title="Add to Cart">
                            <i class="fa-solid fa-basket-shopping text-slate-600 hover:text-amber-500"></i>
                        </button>
                        <button onclick="buyNowSingle(${p.id})" class="col-span-4 btn-whatsapp font-semibold text-xs rounded-xl py-2 flex items-center justify-center gap-1.5 shadow-sm">
                            <i class="fa-brands fa-whatsapp text-sm"></i> Order ke WA
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Render Tab Products based on category and current active tab (Best Seller / Just Landing)
function renderFilteredProducts(category, tab) {
    const container = document.getElementById("tab-products-container");
    if (!container) return;

    let filtered = products.filter(p => p.tag === tab);
    
    if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center text-slate-400">
                <i class="fa-solid fa-box-open text-4xl mb-3"></i>
                <p>Tidak ada produk di kategori ini untuk tab ${tab === 'best-seller' ? 'Best Seller' : 'Just Landing'}.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(p => {
        const hasDiscount = p.originalPrice > p.price;
        const discountBadge = hasDiscount 
            ? `<span class="absolute top-2 left-2 bg-rose-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full z-10">-${Math.round((1 - p.price / p.originalPrice) * 100)}%</span>` 
            : '';

        return `
            <div class="product-card border border-slate-100 rounded-2xl bg-white p-4 relative flex flex-col justify-between group overflow-hidden">
                ${discountBadge}
                <div>
                    <div class="relative overflow-hidden rounded-xl bg-slate-50 h-36 mb-3 flex items-center justify-center">
                        <img src="${p.image}" alt="${p.name}" class="object-cover h-full w-full group-hover:scale-105 transition-smooth duration-500">
                    </div>
                    <div class="text-xs text-slate-400 font-medium mb-1">${p.brand}</div>
                    <h3 class="font-heading text-sm font-semibold text-slate-800 hover:text-amber-500 transition-colors mb-1 line-clamp-2 min-h-[40px] cursor-pointer" onclick="buyNowSingle(${p.id})">
                        ${p.name}
                    </h3>
                    <div class="flex items-center gap-1 mb-2">
                        <div class="flex text-amber-400 text-xs">
                            ${Array.from({length: 5}, (_, i) => `<i class="${i < p.rating ? 'fa-solid' : 'fa-regular'} fa-star"></i>`).join('')}
                        </div>
                        <span class="text-[10px] text-slate-400">(${p.ratingCount})</span>
                    </div>
                </div>
                <div>
                    <div class="flex items-baseline gap-2 mb-3">
                        <span class="text-base font-bold text-amber-500 font-heading">$${p.price.toFixed(2)}</span>
                        ${hasDiscount ? `<span class="text-xs text-slate-400 line-through">$${p.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <!-- Actions -->
                    <div class="grid grid-cols-5 gap-2">
                        <button onclick="addToCart(${p.id})" class="col-span-1 border border-slate-200 hover:border-amber-400 hover:bg-amber-50 rounded-xl py-2 flex items-center justify-center transition-smooth" title="Add to Cart">
                            <i class="fa-solid fa-basket-shopping text-slate-600 hover:text-amber-500"></i>
                        </button>
                        <button onclick="buyNowSingle(${p.id})" class="col-span-4 btn-whatsapp font-semibold text-xs rounded-xl py-2 flex items-center justify-center gap-1.5 shadow-sm">
                            <i class="fa-brands fa-whatsapp text-sm"></i> Order WA
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Search bar functionality filtering both savers and general products
function filterProductsBySearch(query) {
    const container = document.getElementById("tab-products-container");
    if (!container) return;

    if (query === "") {
        // Reset to currently selected tab
        const activeTab = document.querySelector(".tab-btn.active")?.dataset.tab || "best-seller";
        const activeCategory = document.querySelector(".category-filter-btn.active")?.dataset.category || "all";
        renderFilteredProducts(activeCategory, activeTab);
        return;
    }

    const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query));

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center text-slate-400">
                <i class="fa-solid fa-magnifying-glass text-4xl mb-3"></i>
                <p>Tidak menemukan produk dengan kata kunci "${query}".</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(p => {
        const hasDiscount = p.originalPrice > p.price;
        return `
            <div class="product-card border border-slate-100 rounded-2xl bg-white p-4 relative flex flex-col justify-between group overflow-hidden">
                <div>
                    <div class="relative overflow-hidden rounded-xl bg-slate-50 h-36 mb-3 flex items-center justify-center">
                        <img src="${p.image}" alt="${p.name}" class="object-cover h-full w-full group-hover:scale-105 transition-smooth duration-500">
                    </div>
                    <div class="text-xs text-slate-400 font-medium mb-1">${p.brand}</div>
                    <h3 class="font-heading text-sm font-semibold text-slate-800 hover:text-amber-500 transition-colors mb-1 line-clamp-2 min-h-[40px] cursor-pointer" onclick="buyNowSingle(${p.id})">
                        ${p.name}
                    </h3>
                    <div class="flex items-center gap-1 mb-2">
                        <div class="flex text-amber-400 text-xs">
                            ${Array.from({length: 5}, (_, i) => `<i class="${i < p.rating ? 'fa-solid' : 'fa-regular'} fa-star"></i>`).join('')}
                        </div>
                        <span class="text-[10px] text-slate-400">(${p.ratingCount})</span>
                    </div>
                </div>
                <div>
                    <div class="flex items-baseline gap-2 mb-3">
                        <span class="text-base font-bold text-amber-500 font-heading">$${p.price.toFixed(2)}</span>
                        ${hasDiscount ? `<span class="text-xs text-slate-400 line-through">$${p.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="grid grid-cols-5 gap-2">
                        <button onclick="addToCart(${p.id})" class="col-span-1 border border-slate-200 hover:border-amber-400 hover:bg-amber-50 rounded-xl py-2 flex items-center justify-center transition-smooth">
                            <i class="fa-solid fa-basket-shopping text-slate-600"></i>
                        </button>
                        <button onclick="buyNowSingle(${p.id})" class="col-span-4 btn-whatsapp font-semibold text-xs rounded-xl py-2 flex items-center justify-center gap-1.5 shadow-sm">
                            <i class="fa-brands fa-whatsapp text-sm"></i> Order WA
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Add Item to Shopping Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang!`);
}

// Remove Item from Shopping Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Cart Quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity = parseInt(quantity);
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

// Render Cart Drawer Content and Badge Count
function updateCartUI() {
    const cartCountBadge = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartSubtotalEl = document.getElementById("cart-subtotal");
    const cartCheckoutBtn = document.getElementById("checkout-cart-btn");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update Badge
    if (cartCountBadge) {
        cartCountBadge.textContent = totalItems;
        if (totalItems > 0) {
            cartCountBadge.classList.remove("hidden");
        } else {
            cartCountBadge.classList.add("hidden");
        }
    }

    // Update subtotal text
    if (cartSubtotalEl) {
        cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }

    // Render items list inside the modal drawer
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="py-12 text-center text-slate-400">
                    <i class="fa-solid fa-basket-shopping text-4xl mb-2"></i>
                    <p class="text-sm">Keranjang belanja kosong.</p>
                </div>
            `;
            if (cartCheckoutBtn) cartCheckoutBtn.disabled = true;
        } else {
            if (cartCheckoutBtn) cartCheckoutBtn.disabled = false;
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="flex items-center gap-3 border-b border-slate-100 py-3">
                    <img src="${item.image}" alt="${item.name}" class="h-12 w-12 object-cover rounded-lg bg-slate-50">
                    <div class="flex-1 min-w-0">
                        <h4 class="text-xs font-semibold text-slate-800 truncate">${item.name}</h4>
                        <p class="text-xs text-amber-500 font-bold">$${item.price.toFixed(2)}</p>
                        <div class="flex items-center gap-2 mt-1">
                            <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="text-slate-400 hover:text-amber-500 text-xs px-1.5 py-0.5 border border-slate-200 rounded">-</button>
                            <span class="text-xs text-slate-700 font-medium">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="text-slate-400 hover:text-amber-500 text-xs px-1.5 py-0.5 border border-slate-200 rounded">+</button>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-slate-400 hover:text-rose-500 p-1">
                        <i class="fa-regular fa-trash-can text-sm"></i>
                    </button>
                </div>
            `).join('');
        }
    }
}

// Single Product Direct Order to WhatsApp
function buyNowSingle(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const message = `Halo ${STORE_NAME}, saya tertarik untuk memesan produk berikut:
    
- *Produk*: ${product.name}
- *Kategori*: ${product.category}
- *Jumlah*: 1 pcs
- *Harga*: $${product.price.toFixed(2)}

Mohon info untuk ketersediaan stok dan kelanjutan pengirimannya. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(waUrl, "_blank");
}

// Checkout Entire Cart via WhatsApp
function checkoutCart() {
    if (cart.length === 0) return;

    let itemsMessage = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        itemsMessage += `${index + 1}. *${item.name}* (${item.quantity}x) - $${itemTotal.toFixed(2)}\n`;
    });

    const message = `Halo ${STORE_NAME}, saya ingin memesan daftar belanjaan berikut dari website:

${itemsMessage}
*Total Belanja*: $${subtotal.toFixed(2)}

Mohon konfirmasi pesanan saya untuk langkah pembayaran dan pengiriman selanjutnya. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Clear cart upon ordering
    cart = [];
    updateCartUI();
    
    // Hide Cart Modal
    const cartModal = document.getElementById("cart-modal");
    if (cartModal) cartModal.classList.add("hidden");

    window.open(waUrl, "_blank");
}

// Simple Toast Notification
function showToast(message) {
    const existingToast = document.getElementById("toast-notification");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.className = "fixed bottom-5 left-5 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 animate-bounce";
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 text-base"></i> ${message}`;
    
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("opacity-0", "transition-opacity", "duration-500");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}
