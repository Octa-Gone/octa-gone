// --- OctaGone E-Commerce Application Script ---

// Product Database
const PRODUCTS_DATABASE = [
    {
        id: 1,
        title: "OctaGlow MagSafe Wireless Charger",
        category: "chargers",
        categoryName: "Chargers & Power",
        price: 39.99,
        rating: 4.8,
        reviewsCount: 142,
        image: "assets/wireless_charger.png",
        badge: "Hot",
        description: "A premium octagonal wireless charger featuring MagSafe magnetic alignment and an elegant glowing blue LED accent ring. Charge in style.",
        features: [
            "15W wireless fast charging",
            "Strong magnetic MagSafe alignment",
            "Customizable glowing blue LED accent light",
            "Premium aerospace-grade aluminum base",
            "Built-in foreign object detection & overheat safety"
        ],
        specifications: {
            "Power Output": "15W / 10W / 7.5W / 5W",
            "Connector Type": "USB-C (Cable Included)",
            "Material": "Anodized Aluminum & Tempered Glass",
            "Dimensions": "80mm x 80mm x 8mm",
            "Weight": "72g"
        },
        reviews: [
            { author: "Sanduni P.", rating: 5, text: "Excellent charger. The glowing octagonal ring matches my desk setup perfectly!", date: "2 days ago" },
            { author: "Kusal D.", rating: 4, text: "Very fast charging for my iPhone. Magnet is extremely strong.", date: "1 week ago" }
        ]
    },
    {
        id: 2,
        title: "OctaHear ANC Wireless Headphones",
        category: "audio",
        categoryName: "Audio",
        price: 149.99,
        rating: 4.9,
        reviewsCount: 98,
        image: "assets/anc_headphones.png",
        badge: "Premium",
        description: "Immerse yourself in pure sound with active noise-cancelling over-ear headphones. Engineered with high-fidelity drivers and memory-foam cushions.",
        features: [
            "Hybrid Active Noise Cancelling (up to 40dB)",
            "High-Resolution Audio certified drivers",
            "Up to 40 hours of battery life with ANC on",
            "Comfort-fit memory-foam ear cushions",
            "Bluetooth 5.3 with multi-point connectivity"
        ],
        specifications: {
            "Driver Size": "40mm Dynamic",
            "Battery Life": "40 hrs (ANC on) / 60 hrs (ANC off)",
            "Charging Time": "1.5 hours (USB-C)",
            "Frequency Response": "20Hz - 40kHz",
            "Weight": "250g"
        },
        reviews: [
            { author: "Amila S.", rating: 5, text: "The noise cancelling is incredible. Can't hear anything in the office. Worth every rupee!", date: "3 days ago" },
            { author: "Nuwan K.", rating: 5, text: "Super comfortable. I wear them for hours while programming.", date: "2 weeks ago" }
        ]
    },
    {
        id: 3,
        title: "OctaBand Sport Smartwatch",
        category: "wearables",
        categoryName: "Smart Wearables",
        price: 89.99,
        rating: 4.7,
        reviewsCount: 215,
        image: "assets/smartwatch.png",
        badge: "Best Seller",
        description: "A premium smartwatch featuring an AMOLED display, comprehensive fitness tracking, and a long-lasting battery. Stay active and connected.",
        features: [
            "1.4-inch high-definition AMOLED display",
            "Heart rate, sleep, SpO2, and stress monitoring",
            "Built-in GPS for accurate workout tracking",
            "5ATM water resistance (swim-proof)",
            "Up to 10 days of battery life per charge"
        ],
        specifications: {
            "Display Size": "1.4 inches AMOLED",
            "Resolution": "454 x 454 pixels",
            "Water Resistance": "5ATM (up to 50m)",
            "Battery Capacity": "300mAh",
            "Sensors": "Optical Heart Rate, Accelerometer, Gyroscope, GPS"
        },
        reviews: [
            { author: "Dilhani W.", rating: 5, text: "Really nice screen. The sports tracking is very accurate and battery lasts more than a week.", date: "5 days ago" },
            { author: "Thisara L.", rating: 4, text: "Excellent smartwatch. Great value compared to expensive brands.", date: "1 month ago" }
        ]
    },
    {
        id: 4,
        title: "OctaShield MagSafe Leather Case",
        category: "cases",
        categoryName: "Cases & Protection",
        price: 29.99,
        rating: 4.6,
        reviewsCount: 312,
        image: "assets/leather_case.png",
        badge: "New",
        description: "Crafted from premium eco-friendly leather, this case offers tactile metallic buttons and MagSafe support for seamless wireless accessories attachment.",
        features: [
            "Genuine top-grain eco-leather material",
            "Fully compatible with MagSafe chargers and mounts",
            "Metallic tactical volume and power buttons",
            "10ft drop protection with shock-absorbing inner shell",
            "Raised bezels for screen and camera lens protection"
        ],
        specifications: {
            "Material": "Eco-friendly Leather & TPU Frame",
            "Drop Protection": "10 feet (MIL-STD-810G)",
            "Compatibility": "iPhone 15/16 Series (Select model)",
            "Finish": "Textured Leather Matte",
            "Weight": "35g"
        },
        reviews: [
            { author: "Ruwan M.", rating: 4, text: "Very nice leather finish. Feels premium and fits perfectly.", date: "4 days ago" }
        ]
    },
    {
        id: 5,
        title: "OctaCharge 20K Power Bank",
        category: "chargers",
        categoryName: "Chargers & Power",
        price: 49.99,
        rating: 4.8,
        reviewsCount: 76,
        image: "assets/power_bank.png",
        badge: "Essential",
        description: "A compact 20,000mAh portable charger with USB-C Power Delivery and a smart LED percentage display. Never run out of juice.",
        features: [
            "20,000mAh high capacity cell",
            "22.5W USB-C Power Delivery fast charging",
            "Smart LED digital display for remaining power",
            "Triple outputs (1x USB-C, 2x USB-A)",
            "Travel-safe certified design"
        ],
        specifications: {
            "Capacity": "20,000mAh / 74Wh",
            "Input": "USB-C 18W PD",
            "Output": "USB-C 22.5W PD, USB-A 18W",
            "Dimensions": "142mm x 68mm x 26mm",
            "Weight": "345g"
        },
        reviews: [
            { author: "Nipun T.", rating: 5, text: "Charges my phone fast and the remaining percentage display is very useful. Great for traveling.", date: "1 week ago" }
        ]
    },
    {
        id: 6,
        title: "OctaBuds Pro Gaming Earbuds",
        category: "audio",
        categoryName: "Audio",
        price: 59.99,
        rating: 4.5,
        reviewsCount: 184,
        image: "assets/gaming_earbuds.png",
        badge: "Sale",
        description: "Low-latency true wireless earbuds with dual-microphone call noise cancellation and sleek breathing blue LED cases.",
        features: [
            "Ultra-low latency gaming mode (45ms)",
            "Immersive 3D positional surround sound",
            "Environmental Noise Cancellation (ENC) dual mics",
            "Breathing blue LED lighting effects on case & buds",
            "IPX5 sweat and splash resistance"
        ],
        specifications: {
            "Latency": "45ms (Low Latency Mode)",
            "Driver": "12mm Composite",
            "Playtime": "6 hours (Buds) / 28 hours (with Case)",
            "Waterproof Rating": "IPX5",
            "Bluetooth": "5.3"
        },
        reviews: [
            { author: "Lahiru P.", rating: 5, text: "Excellent for gaming. Almost no delay! Sounds very clear.", date: "2 weeks ago" }
        ]
    }
];

// App State
let cart = [];

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    initTheme();
    setupCommonHeaderFooter();
    setupCommonTicker();
    
    // Page-specific initializers
    const path = window.location.pathname;
    if (path.includes("shop.html")) {
        initShopPage();
    } else if (path.includes("product.html")) {
        initProductDetailPage();
    } else if (path.includes("cart.html")) {
        initCartPage();
    } else if (path.includes("contact.html")) {
        initContactPage();
    } else {
        initHomePage();
    }
});

// Load cart from local storage
function loadCart() {
    const savedCart = localStorage.getItem("octagone_cart");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
    updateCartBadge();
}

// Save cart to local storage
function saveCart() {
    localStorage.setItem("octagone_cart", JSON.stringify(cart));
    updateCartBadge();
}

// Update Cart Badge Count
function updateCartBadge() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badges = document.querySelectorAll(".cart-badge");
    badges.forEach(b => {
        b.textContent = count;
        b.style.display = count > 0 ? "block" : "none";
    });
}

// Initialize Theme
function initTheme() {
    let theme = localStorage.getItem("octagone_theme") || "light";
    document.body.setAttribute("data-theme", theme);
    updateThemeIcon(theme);
}

// Toggle Theme
function toggleTheme() {
    let currentTheme = document.body.getAttribute("data-theme") || "light";
    let newTheme = currentTheme === "light" ? "dark" : "light";
    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("octagone_theme", newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    
    if (theme === "dark") {
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM6.161 5.1a.75.75 0 0 1 1.06 0l1.59 1.59a.75.75 0 1 1-1.06 1.06l-1.59-1.59a.75.75 0 0 1 0-1.06Zm11.678 0a.75.75 0 0 1 0 1.06l-1.59 1.59a.75.75 0 1 1-1.06-1.06l1.59-1.59a.75.75 0 0 1 1.06 0ZM12 5.25a6.75 6.75 0 1 0 6.75 6.75A6.758 6.758 0 0 0 12 5.25Zm0 12a5.25 5.25 0 1 1 5.25-5.25A5.256 5.256 0 0 1 12 17.25Zm0 1.5a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25a.75.75 0 0 1 .75-.75Zm-5.839.661a.75.75 0 0 1 1.06 0l1.59 1.59a.75.75 0 1 1-1.06 1.06l-1.59-1.59a.75.75 0 0 1 0-1.06Zm11.678 0a.75.75 0 0 1 0 1.06l-1.59 1.59a.75.75 0 1 1-1.06-1.06l1.59-1.59a.75.75 0 0 1 1.06 0ZM2.25 12a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Zm16.5 0a.75.75 0 0 1 .75-.75H21.75a.75.75 0 0 1 0 1.5H19.5a.75.75 0 0 1-.75-.75Z" />
            </svg>
        `;
    } else {
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path fill-rule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 1 1-16.908-11.5 10.514 10.514 0 0 1 4.028-2.072Z" clip-rule="evenodd" />
            </svg>
        `;
    }
}

// Setup common elements on header & footer dynamically if needed
function setupCommonHeaderFooter() {
    // Set active class on main nav depending on path
    const navLinks = document.querySelectorAll("nav.main-nav a");
    const path = window.location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (path.includes(href) || (href === "index.html" && path.endsWith("/"))) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Handle Newsletter submit
    const newsletterBtn = document.getElementById("newsletter-btn");
    const emailInput = document.getElementById("newsletter-email");
    if (newsletterBtn && emailInput) {
        newsletterBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();
            if (email) {
                alert(`Thank you! ${email} has been subscribed to OctaGone newsletter.`);
                emailInput.value = "";
            } else {
                alert("Please enter a valid email address.");
            }
        });
    }

    // Set up theme toggle click listener
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", toggleTheme);
    }
}

// Setup promotions ticker
function setupCommonTicker() {
    const container = document.getElementById("ticker-container");
    if (!container) return;

    const promos = [
        "Use code <strong>OCTA10</strong> for 10% off your first order!",
        "Free worldwide shipping on all orders over $75!",
        "New Arrivals: <strong>OctaGlow MagSafe Charger</strong> is now in stock!",
        "Enjoy a 1-Year replacement warranty on all electronic items.",
        "Sign up for our newsletter to get VIP discounts & launch updates!"
    ];

    // Double lists to make loops infinite
    const doublePromos = [...promos, ...promos];
    container.innerHTML = doublePromos.map(item => `
        <div class="ticker-item">
            ${item}
        </div>
    `).join("");
}

// Helper to generate star icons HTML
function getStarsHtml(rating) {
    let html = "";
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            html += `<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        } else if (i === fullStars && hasHalf) {
            html += `<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" style="opacity: 0.7;"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27l6.18 3.73-1.64-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;
        } else {
            html += `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        }
    }
    return html;
}

// Helper to render product card item
function renderProductCard(product) {
    return `
        <div class="product-card glass-panel">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            <div class="product-img-wrap" onclick="navigateToProduct(${product.id})">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <span class="product-cat">${product.categoryName}</span>
                <a href="product.html?id=${product.id}" class="product-title">${product.title}</a>
                <div class="rating-row">
                    <div class="rating-stars">${getStarsHtml(product.rating)}</div>
                    <span>(${product.reviewsCount})</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn-add-cart" onclick="quickAddToCart(event, ${product.id})" title="Add to Cart">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Navigate to detail page
function navigateToProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

// Quick Add to Cart from grids
function quickAddToCart(event, id) {
    event.stopPropagation();
    const product = PRODUCTS_DATABASE.find(p => p.id === id);
    if (!product) return;
    
    // Add default color/size
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: id,
            quantity: 1,
            selectedSize: "Standard",
            selectedColor: "Default"
        });
    }
    saveCart();
    
    // Nice toast notification or alert
    alert(`"${product.title}" has been added to your shopping cart!`);
}

// --- Home Page Module ---
function initHomePage() {
    const featuredGrid = document.getElementById("featured-products-grid");
    if (!featuredGrid) return;
    
    // Render first 4 items as featured products
    const featured = PRODUCTS_DATABASE.slice(0, 4);
    featuredGrid.innerHTML = featured.map(p => renderProductCard(p)).join("");
}

// --- Shop Catalog Page Module ---
let activeFilters = {
    search: "",
    categories: [],
    maxPrice: 200
};
let activeSort = "popular";

function initShopPage() {
    // Bind search and filter events
    const shopSearch = document.getElementById("shop-search-input");
    if (shopSearch) {
        shopSearch.addEventListener("input", (e) => {
            activeFilters.search = e.target.value.toLowerCase().trim();
            renderShopCatalog();
        });
    }

    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            activeSort = e.target.value;
            renderShopCatalog();
        });
    }

    const priceSlider = document.getElementById("price-slider");
    const priceLimitVal = document.getElementById("price-limit-val");
    if (priceSlider && priceLimitVal) {
        priceSlider.addEventListener("input", (e) => {
            activeFilters.maxPrice = parseFloat(e.target.value);
            priceLimitVal.textContent = `$${activeFilters.maxPrice}`;
            renderShopCatalog();
        });
    }

    // Bind checkboxes
    const checkboxes = document.querySelectorAll(".category-checkbox");
    checkboxes.forEach(box => {
        box.addEventListener("change", () => {
            const selected = [];
            checkboxes.forEach(b => {
                if (b.checked) selected.push(b.value);
            });
            activeFilters.categories = selected;
            renderShopCatalog();
        });
    });

    renderShopCatalog();
}

function renderShopCatalog() {
    const grid = document.getElementById("shop-products-grid");
    const countSpan = document.getElementById("catalog-result-count");
    if (!grid) return;

    // Filter items
    let filtered = PRODUCTS_DATABASE.filter(p => {
        const matchSearch = p.title.toLowerCase().includes(activeFilters.search) ||
                            p.description.toLowerCase().includes(activeFilters.search);
        
        const matchCat = activeFilters.categories.length === 0 || 
                         activeFilters.categories.includes(p.category);
        
        const matchPrice = p.price <= activeFilters.maxPrice;

        return matchSearch && matchCat && matchPrice;
    });

    // Sort items
    if (activeSort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        // default "popular"
        filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    // Renders
    countSpan.textContent = `Showing ${filtered.length} products`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-catalog">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z" />
                </svg>
                <h3>No Items Found</h3>
                <p>We couldn't find any products matching your specific filters. Try loosening your options.</p>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(p => renderProductCard(p)).join("");
    }
}

// --- Product Detail Page Module ---
let selectedProduct = null;
let currentTab = "specs";
let detailReviewRating = 5;

function initProductDetailPage() {
    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id")) || 1; // default to first product

    selectedProduct = PRODUCTS_DATABASE.find(p => p.id === id);
    if (!selectedProduct) {
        window.location.href = "shop.html";
        return;
    }

    // Render product main layout details
    document.getElementById("detail-category").textContent = selectedProduct.categoryName;
    document.getElementById("detail-title").textContent = selectedProduct.title;
    document.getElementById("detail-price").textContent = `$${selectedProduct.price.toFixed(2)}`;
    document.getElementById("detail-description").textContent = selectedProduct.description;

    const mainImg = document.getElementById("detail-main-img-element");
    if (mainImg) {
        mainImg.src = selectedProduct.image;
        mainImg.alt = selectedProduct.title;
    }

    // Features bullets
    const featuresList = document.getElementById("detail-features-list");
    if (featuresList) {
        featuresList.innerHTML = selectedProduct.features.map(f => `<li>${f}</li>`).join("");
    }

    // Render specs table
    renderSpecsTable();

    // Render reviews list
    renderReviewsTab();

    // Quantity controls
    const qtyInput = document.getElementById("product-qty");
    const qtyMinus = document.getElementById("qty-minus");
    const qtyPlus = document.getElementById("qty-plus");

    if (qtyInput && qtyMinus && qtyPlus) {
        qtyMinus.addEventListener("click", () => {
            let val = parseInt(qtyInput.value) || 1;
            if (val > 1) qtyInput.value = val - 1;
        });

        qtyPlus.addEventListener("click", () => {
            let val = parseInt(qtyInput.value) || 1;
            qtyInput.value = val + 1;
        });
    }

    // Action buttons
    const btnCart = document.getElementById("btn-add-to-cart");
    const btnBuy = document.getElementById("btn-buy-now");

    if (btnCart) {
        btnCart.addEventListener("click", () => {
            const qty = parseInt(qtyInput.value) || 1;
            addProductToCart(selectedProduct.id, qty);
        });
    }

    if (btnBuy) {
        btnBuy.addEventListener("click", () => {
            const qty = parseInt(qtyInput.value) || 1;
            addProductToCart(selectedProduct.id, qty);
            window.location.href = "cart.html";
        });
    }

    // Setup specs / reviews Tab toggler
    const tabSpecs = document.getElementById("tab-specs-btn");
    const tabReviews = document.getElementById("tab-reviews-btn");

    if (tabSpecs && tabReviews) {
        tabSpecs.addEventListener("click", () => switchTab("specs"));
        tabReviews.addEventListener("click", () => switchTab("reviews"));
    }

    // Setup review stars input click handler
    const starsInput = document.querySelectorAll(".star-rating-input span");
    starsInput.forEach(star => {
        star.addEventListener("click", (e) => {
            detailReviewRating = parseInt(e.currentTarget.dataset.value);
            starsInput.forEach(s => {
                const val = parseInt(s.dataset.value);
                if (val <= detailReviewRating) {
                    s.classList.add("selected");
                } else {
                    s.classList.remove("selected");
                }
            });
        });
    });

    // Review submit
    const submitReviewBtn = document.getElementById("submit-review-btn");
    if (submitReviewBtn) {
        submitReviewBtn.addEventListener("click", handleReviewSubmit);
    }

    // Render suggested/related items
    renderSuggestedItems();
}

function addProductToCart(id, qty) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            id: id,
            quantity: qty,
            selectedSize: "Standard",
            selectedColor: "Default"
        });
    }
    saveCart();
    alert(`Successfully added ${qty}x product(s) to your shopping cart.`);
}

function switchTab(tabName) {
    currentTab = tabName;
    const tabSpecsBtn = document.getElementById("tab-specs-btn");
    const tabReviewsBtn = document.getElementById("tab-reviews-btn");
    const specsContent = document.getElementById("specs-content");
    const reviewsContent = document.getElementById("reviews-content");

    if (currentTab === "specs") {
        tabSpecsBtn.classList.add("active");
        tabReviewsBtn.classList.remove("active");
        specsContent.classList.add("active");
        reviewsContent.classList.remove("active");
    } else {
        tabSpecsBtn.classList.remove("active");
        tabReviewsBtn.classList.add("active");
        specsContent.classList.remove("active");
        reviewsContent.classList.add("active");
    }
}

function renderSpecsTable() {
    const tbody = document.getElementById("specs-table-tbody");
    if (!tbody) return;

    const specs = selectedProduct.specifications;
    tbody.innerHTML = Object.entries(specs).map(([key, val]) => `
        <tr>
            <td class="specs-label">${key}</td>
            <td class="specs-value">${val}</td>
        </tr>
    `).join("");
}

function renderReviewsTab() {
    const summaryScore = document.getElementById("reviews-summary-score");
    const summaryStars = document.getElementById("reviews-summary-stars");
    const summaryTotal = document.getElementById("reviews-summary-total");
    const list = document.getElementById("product-reviews-list");

    if (!list) return;

    summaryScore.textContent = selectedProduct.rating.toFixed(1);
    summaryStars.innerHTML = getStarsHtml(selectedProduct.rating);
    summaryTotal.textContent = `Based on ${selectedProduct.reviewsCount} reviews`;

    // Render individual reviews
    list.innerHTML = selectedProduct.reviews.map(r => `
        <div class="review-card glass-panel">
            <div class="review-header">
                <span class="review-user">${r.author}</span>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="rating-stars" style="margin-bottom: 8px; color: var(--rating-star);">${getStarsHtml(r.rating)}</div>
            <p class="review-text">${r.text}</p>
        </div>
    `).join("");
}

function handleReviewSubmit(e) {
    e.preventDefault();
    const nameInput = document.getElementById("review-author");
    const textInput = document.getElementById("review-text");

    const authorName = nameInput.value.trim();
    const reviewText = textInput.value.trim();

    if (!authorName || !reviewText) {
        alert("Please fill out both your name and review message fields.");
        return;
    }

    // Add review
    selectedProduct.reviews.unshift({
        author: authorName,
        rating: detailReviewRating,
        text: reviewText,
        date: "Just now"
    });

    selectedProduct.reviewsCount += 1;
    // Calculate new average rating
    const totalRating = selectedProduct.reviews.reduce((sum, r) => sum + r.rating, 0);
    selectedProduct.rating = totalRating / selectedProduct.reviews.length;

    // Reset inputs
    nameInput.value = "";
    textInput.value = "";
    
    // Re-render
    renderReviewsTab();
    alert("Thank you! Your product review has been submitted successfully.");
}

function renderSuggestedItems() {
    const grid = document.getElementById("suggested-products-grid");
    if (!grid) return;

    // Filter items in the same category
    let suggestions = PRODUCTS_DATABASE.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id);
    if (suggestions.length === 0) {
        suggestions = PRODUCTS_DATABASE.filter(p => p.id !== selectedProduct.id).slice(0, 3);
    } else {
        suggestions = suggestions.slice(0, 3);
    }

    grid.innerHTML = suggestions.map(p => renderProductCard(p)).join("");
}


// --- Cart & Checkout Module ---
let activeStep = 1;
let cartSubtotal = 0;
let discountPercent = 0;

function initCartPage() {
    renderCart();

    // Promo code handler
    const btnPromo = document.getElementById("btn-apply-promo");
    const promoInput = document.getElementById("promo-input");

    if (btnPromo && promoInput) {
        btnPromo.addEventListener("click", () => {
            const code = promoInput.value.trim().toUpperCase();
            if (code === "OCTA10") {
                discountPercent = 0.10;
                alert("Promo code OCTA10 applied! You received a 10% discount.");
                renderCart();
            } else if (code === "OCTAFREE") {
                alert("Promo code OCTAFREE applied! (Simulated Free Shipping)");
                renderCart();
            } else {
                alert("Invalid promotion code.");
            }
        });
    }

    // Action flow buttons
    const checkoutBtn = document.getElementById("btn-checkout");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            goToCheckoutStep(2); // Info page
        });
    }

    const modalClose = document.getElementById("modal-close");
    if (modalClose) {
        modalClose.addEventListener("click", () => {
            const modal = document.getElementById("modal-overlay");
            modal.style.display = "none";
            // Clear cart upon successful order
            cart = [];
            saveCart();
            window.location.href = "shop.html";
        });
    }
}

function renderCart() {
    const container = document.getElementById("cart-items-container");
    const summaryCard = document.getElementById("cart-summary-panel");
    const stepsBar = document.getElementById("checkout-steps-bar");
    
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
                <h3>Your Cart is Empty</h3>
                <p>Add some high-quality mobile accessories or electronic gadgets to get started!</p>
                <a href="shop.html" class="btn btn-primary">Go To Shop</a>
            </div>
        `;
        if (summaryCard) summaryCard.style.display = "none";
        if (stepsBar) stepsBar.style.display = "none";
        return;
    }

    if (summaryCard) summaryCard.style.display = "block";
    if (stepsBar) stepsBar.style.display = "flex";

    if (activeStep === 1) {
        // Step 1: Shopping Cart list view
        let html = "";
        cartSubtotal = 0;

        cart.forEach((item, index) => {
            const prod = PRODUCTS_DATABASE.find(p => p.id === item.id);
            if (!prod) return;

            const itemTotal = prod.price * item.quantity;
            cartSubtotal += itemTotal;

            html += `
                <div class="cart-item glass-panel">
                    <div class="cart-item-img">
                        <img src="${prod.image}" alt="${prod.title}">
                    </div>
                    <div class="cart-item-details">
                        <a href="product.html?id=${prod.id}" class="cart-item-title">${prod.title}</a>
                        <div class="cart-item-meta">
                            Category: ${prod.categoryName}
                        </div>
                    </div>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="modifyCartQty(${index}, -1)">-</button>
                        <input type="text" class="qty-input" value="${item.quantity}" readonly>
                        <button class="qty-btn" onclick="modifyCartQty(${index}, 1)">+</button>
                    </div>
                    <div class="cart-item-price">
                        $${itemTotal.toFixed(2)}
                    </div>
                    <button class="cart-item-remove" onclick="removeCartItem(${index})" title="Remove Item">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.01.76-1.87 1.76-1.921A48.916 48.916 0 0 1 12 2.25c1.168 0 2.316.042 3.44.123 1 .051 1.76.911 1.76 1.905ZM9.75 9.75a.75.75 0 0 0-1.5 0v5.5a.75.75 0 0 0 1.5 0v-5.5Zm4.5 0a.75.75 0 0 0-1.5 0v5.5a.75.75 0 0 0 1.5 0v-5.5Z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </div>
            `;
        });

        container.innerHTML = `<div class="cart-items-panel">${html}</div>`;
        renderSummaryCard();
    } else if (activeStep === 2) {
        // Step 2: Customer Shipping Form
        container.innerHTML = `
            <div class="checkout-panel glass-panel">
                <h3 class="checkout-title">Shipping Address</h3>
                <form id="shipping-form" onsubmit="handleInfoSubmit(event)">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="first-name">First Name *</label>
                            <input type="text" id="first-name" required placeholder="John">
                        </div>
                        <div class="form-group">
                            <label for="last-name">Last Name *</label>
                            <input type="text" id="last-name" required placeholder="Doe">
                        </div>
                        <div class="form-group full-width">
                            <label for="address">Address *</label>
                            <input type="text" id="address" required placeholder="123 Octagon Lane">
                        </div>
                        <div class="form-group">
                            <label for="city">City *</label>
                            <input type="text" id="city" required placeholder="Colombo">
                        </div>
                        <div class="form-group">
                            <label for="postal">Postal Code *</label>
                            <input type="text" id="postal" required placeholder="00100">
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone *</label>
                            <input type="tel" id="phone" required placeholder="0771234567">
                        </div>
                        <div class="form-group">
                            <label for="email">Email *</label>
                            <input type="email" id="email" required placeholder="john@example.com">
                        </div>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="goToCheckoutStep(1)">Back To Cart</button>
                        <button type="submit" class="btn btn-primary">Continue to Payment</button>
                    </div>
                </form>
            </div>
        `;
        renderSummaryCard();
    } else if (activeStep === 3) {
        // Step 3: Payment Choice Selection
        container.innerHTML = `
            <div class="checkout-panel glass-panel">
                <h3 class="checkout-title">Payment Method</h3>
                <div class="payment-options">
                    <div class="payment-opt active" id="pay-cod" onclick="selectPaymentMethod('cod')">
                        <input type="radio" name="payment" id="radio-cod" checked>
                        <div class="payment-opt-label">
                            <span class="payment-opt-title">Cash On Delivery (COD)</span>
                            <span class="payment-opt-desc">Pay with cash upon delivery of items.</span>
                        </div>
                    </div>
                    <div class="payment-opt" id="pay-card" onclick="selectPaymentMethod('card')">
                        <input type="radio" name="payment" id="radio-card">
                        <div class="payment-opt-label">
                            <span class="payment-opt-title">Credit / Debit Card</span>
                            <span class="payment-opt-desc">Pay securely using Visa, MasterCard, or Amex.</span>
                        </div>
                    </div>
                </div>
                
                <div id="card-fields-container" style="display:none; margin-top:20px; border-top: 1px solid var(--border-color); padding-top:20px;">
                    <div class="form-group">
                        <label for="card-num">Card Number</label>
                        <input type="text" id="card-num" placeholder="1234 5678 9101 1121">
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="card-expiry">Expiry Date</label>
                            <input type="text" id="card-expiry" placeholder="MM/YY">
                        </div>
                        <div class="form-group">
                            <label for="card-cvv">CVV</label>
                            <input type="password" id="card-cvv" placeholder="123">
                        </div>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; margin-top:30px;">
                    <button type="button" class="btn btn-secondary" onclick="goToCheckoutStep(2)">Back To Shipping</button>
                    <button type="button" class="btn btn-primary" onclick="processOrderCheckout()">Place Order</button>
                </div>
            </div>
        `;
        renderSummaryCard();
    }
}

function modifyCartQty(index, dir) {
    if (cart[index]) {
        cart[index].quantity += dir;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        saveCart();
        renderCart();
    }
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function renderSummaryCard() {
    const summaryCard = document.getElementById("cart-summary-panel");
    if (!summaryCard) return;

    const discountAmount = cartSubtotal * discountPercent;
    const shipping = cartSubtotal > 75 ? 0 : 5.00;
    const tax = cartSubtotal * 0.05; // 5% simulated VAT
    const finalTotal = cartSubtotal - discountAmount + shipping + tax;

    summaryCard.innerHTML = `
        <div class="glass-panel cart-summary-card">
            <h3 class="summary-title">Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${cartSubtotal.toFixed(2)}</span>
            </div>
            ${discountAmount > 0 ? `
                <div class="summary-row" style="color: var(--accent-green);">
                    <span>Discount (10%)</span>
                    <span>-$${discountAmount.toFixed(2)}</span>
                </div>
            ` : ""}
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div class="summary-row">
                <span>Est. Tax (5%)</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            
            ${activeStep === 1 ? `
                <div class="promo-code-wrap">
                    <input type="text" id="promo-input" placeholder="Promo code (OCTA10)" value="${discountPercent > 0 ? "OCTA10" : ""}">
                    <button class="btn-apply-promo" id="btn-apply-promo-action" onclick="applyDiscountPromo()">Apply</button>
                </div>
            ` : ""}

            <div class="summary-row total">
                <span>Total</span>
                <span>$${finalTotal.toFixed(2)}</span>
            </div>
            
            ${activeStep === 1 ? `
                <button class="btn btn-primary btn-checkout-action" onclick="goToCheckoutStep(2)">Proceed To Checkout</button>
            ` : ""}
        </div>
    `;
}

function applyDiscountPromo() {
    const input = document.getElementById("promo-input");
    if (!input) return;
    const code = input.value.trim().toUpperCase();
    if (code === "OCTA10") {
        discountPercent = 0.10;
        alert("Promo code applied successfully!");
        renderCart();
    } else {
        alert("Invalid promo code.");
    }
}

function goToCheckoutStep(step) {
    activeStep = step;
    
    // Update step numbers visually
    const stepItems = document.querySelectorAll(".step-item");
    stepItems.forEach((item, index) => {
        const itemStepNum = index + 1;
        item.classList.remove("active", "complete");
        
        if (itemStepNum === activeStep) {
            item.classList.add("active");
        } else if (itemStepNum < activeStep) {
            item.classList.add("complete");
        }
    });

    renderCart();
}

function handleInfoSubmit(e) {
    e.preventDefault();
    goToCheckoutStep(3); // payment step
}

function selectPaymentMethod(method) {
    const codBox = document.getElementById("pay-cod");
    const cardBox = document.getElementById("pay-card");
    const codRadio = document.getElementById("radio-cod");
    const cardRadio = document.getElementById("radio-card");
    const cardFields = document.getElementById("card-fields-container");

    if (method === "cod") {
        codBox.classList.add("active");
        cardBox.classList.remove("active");
        codRadio.checked = true;
        cardRadio.checked = false;
        if (cardFields) cardFields.style.display = "none";
    } else {
        cardBox.classList.add("active");
        codBox.classList.remove("active");
        cardRadio.checked = true;
        codRadio.checked = false;
        if (cardFields) cardFields.style.display = "block";
    }
}

function processOrderCheckout() {
    // If credit card selected, validate fields
    const cardRadio = document.getElementById("radio-card");
    if (cardRadio && cardRadio.checked) {
        const num = document.getElementById("card-num").value.trim();
        const exp = document.getElementById("card-expiry").value.trim();
        const cvv = document.getElementById("card-cvv").value.trim();

        if (!num || !exp || !cvv) {
            alert("Please fill in all credit card details.");
            return;
        }
    }

    // Launch success modal
    const modal = document.getElementById("modal-overlay");
    if (modal) {
        modal.style.display = "flex";
        startConfettiAnimation();
    }
}

// Confetti particle simulator
function startConfettiAnimation() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const colors = ["#0077ff", "#00ddff", "#fbbf24", "#22c55e", "#ef4444", "#a855f7"];
    const particles = [];

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -50,
            r: Math.random() * 6 + 4,
            d: Math.random() * canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let remaining = false;
        particles.forEach(p => {
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.tiltAngle) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle);
            p.tilt = Math.sin(p.tiltAngle - (p.r / 3)) * 15;

            if (p.y <= canvas.height) {
                remaining = true;
            }

            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            ctx.stroke();
        });

        if (remaining) {
            requestAnimationFrame(draw);
        }
    }

    draw();
}

// --- Contact Page FAQ Accordions ---
function initContactPage() {
    const faqHeaders = document.querySelectorAll(".faq-header");
    faqHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const isActive = item.classList.contains("active");
            
            // Close all items
            document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
            
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you! Your message has been sent to the OctaGone support team.");
            contactForm.reset();
        });
    }
}
