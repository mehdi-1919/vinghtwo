/**
 * VINGHTWO / STUDIO - Core SPA Application Engine & E-Commerce Logic
 */

// ==========================================================================
// 1. Mock Database (Premium Products & Reviews)
// ==========================================================================
const PRODUCTS = [
    {
        id: "p1",
        name: "01 OVERSIZED HEAVYWEIGHT HOODIE",
        category: "men",
        subCategory: "outerwear",
        price: 180.00,
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Graphite", hex: "#2c2c2c" },
            { name: "Off-White", hex: "#f5f5f0" },
            { name: "Taupe", hex: "#9e948a" }
        ],
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "Crafted from 480GSM premium organic loopback cotton, this oversized hoodie features a double-lined structured hood without drawstrings for a clean profile. Ribbed cuffs and waistband with drop-shoulder tailoring define its signature silhouette.",
        materials: "100% GOTS Certified Organic Cotton. Heavyweight loopback terry. Preshrunk to maintain shape.",
        shipping: "Complimentary express courier shipping. Delivered in sustainable cotton garment bags within 2-4 business days.",
        rating: 4.8,
        reviews: [
            { author: "Julian V.", rating: 5, date: "July 24, 2026", text: "The weight of this hoodie is unbelievable. It hangs perfectly and the drape feels incredibly premium. Worth every dollar." },
            { author: "Sophia M.", rating: 4, date: "June 12, 2026", text: "Very comfortable and heavy. Keep in mind it runs quite large - I size down for a more standard crop." }
        ]
    },
    {
        id: "p2",
        name: "02 DRAPED WOOL OVERCOAT",
        category: "women",
        subCategory: "outerwear",
        price: 450.00,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Camel", hex: "#c5a880" },
            { name: "Midnight Black", hex: "#0b0c0d" }
        ],
        images: [
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "An unstructured tailoring masterpiece, this double-breasted overcoat is woven from virgin Italian wool blended with cashmere for an unmatched soft hand-feel. Features exaggerated notch lapels, deep welt pockets, and a clean tie belt.",
        materials: "85% Virgin Wool, 15% Cashmere. Satin cupro lining. Dry clean only.",
        shipping: "Complimentary worldwide express shipping. Comes with premium wood hanger and branded dust cover.",
        rating: 4.9,
        reviews: [
            { author: "Eleonora B.", rating: 5, date: "August 01, 2026", text: "Elegant, timeless silhouette. Wore it in Paris and received endless compliments. Material feels super luxurious." }
        ]
    },
    {
        id: "p3",
        name: "03 MOTO CUT LEATHER JACKET",
        category: "men",
        subCategory: "outerwear",
        price: 680.00,
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Obsidian Black", hex: "#111111" }
        ],
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1620138546344-7b2c08f5c426?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "A futuristic take on the classic cafe racer, cut from ultra-soft full-grain calfskin leather. Designed with asymmetric heavy-duty silver hardware, zipped cuffs, and custom embossed AURA branding at the back neck.",
        materials: "100% Full-grain Calf Leather. 100% Viscose lining. Heavy Japanese zippers.",
        shipping: "Signature-required courier delivery. Hand-packed in collector-edition premium gift box.",
        rating: 5.0,
        reviews: [
            { author: "Marcus K.", rating: 5, date: "May 28, 2026", text: "Absolutely phenomenal quality leather. The fit is sharp and aggressive. This is an heirloom piece." }
        ]
    },
    {
        id: "p4",
        name: "04 RAW CANVAS CARGO PANTS",
        category: "men",
        subCategory: "bottoms",
        price: 220.00,
        sizes: ["30", "32", "34", "36"],
        colors: [
            { name: "Olive", hex: "#4b5340" },
            { name: "Sand", hex: "#e5ddcf" },
            { name: "Carbon", hex: "#353638" }
        ],
        images: [
            "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "Constructed from highly durable raw cotton canvas, these cargos are tailored with a relaxed straight leg, structural knee pleats, and discrete flat cargo pockets with silver snap closures. Adjusted via metal waist sliders.",
        materials: "100% Heavyweight Cotton Canvas. Reinforced double-stitch seams. Custom brushed steel hardware.",
        shipping: "Complimentary express courier shipping. Ships next business day.",
        rating: 4.6,
        reviews: [
            { author: "Liam T.", rating: 4, date: "April 18, 2026", text: "Very stiff canvas initially, but breaks in beautifully after a couple of wears. Outstanding design." }
        ]
    },
    {
        id: "p5",
        name: "05 STRUCTURAL SILK MAXI",
        category: "women",
        subCategory: "tops",
        price: 380.00,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Champagne", hex: "#ecdcb9" },
            { name: "Midnight Black", hex: "#0b0c0d" }
        ],
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "An elegant, minimalist dress featuring a subtle cowl neckline and a delicate bias-cut silhouette that forms naturally to the body. Finished with a dramatic open back and fine cross-cross adjustable silk cords.",
        materials: "100% Mulberry Silk. Eco-conscious organic dyes. Hand wash cold or dry clean.",
        shipping: "Complimentary shipping. Packaged with bespoke hanger and silk paper layering.",
        rating: 4.7,
        reviews: [
            { author: "Sasha P.", rating: 5, date: "July 02, 2026", text: "The silk is of high quality and heavy enough that it doesn't cling weirdly. Drapes elegantly." }
        ]
    },
    {
        id: "p6",
        name: "06 WAFFLE TEXTURED SWEATER",
        category: "women",
        subCategory: "tops",
        price: 210.00,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Alabaster", hex: "#f0eeeb" },
            { name: "Charcoal", hex: "#4f5154" }
        ],
        images: [
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "Knitted in a premium medium-weight waffle structure, this mock neck sweater combines casual warmth with architectural lines. Features drop shoulders, extended cuffs, and a subtle side slit at the hem.",
        materials: "70% Merino Wool, 30% Organic Cotton. Waffle knit construction.",
        shipping: "Express delivery. Included product care guide for washing wool items.",
        rating: 4.5,
        reviews: [
            { author: "Hanna G.", rating: 4, date: "May 15, 2026", text: "Super cozy, warm, and holds its shape well after washing. Fabric feels very high-grade." }
        ]
    },
    {
        id: "p7",
        name: "07 PREMIUM URBAN CHELSEA BOOTS",
        category: "men",
        subCategory: "shoes",
        price: 340.00,
        sizes: ["8", "9", "10", "11", "12"],
        colors: [
            { name: "Suede Black", hex: "#1f1e1d" },
            { name: "Sand Suede", hex: "#c8bfa7" }
        ],
        images: [
            "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "Handcrafted in Italy from water-repellent calfskin suede, these sleek Chelsea boots are constructed with a durable Goodyear welt, breathable calf leather lining, and high-elasticity side goring for seamless wear.",
        materials: "100% Italian Calf Suede. Leather sole with rubber inserts. Hand-stitched detailing.",
        shipping: "Complimentary worldwide express shipping. Handbags, shoe horns and flannel dust bags included.",
        rating: 4.7,
        reviews: [
            { author: "Alexander D.", rating: 5, date: "June 20, 2026", text: "Elegant shape, not overly bulky. Comfort is 10/10 from day one. Best suede Chelsea I own." }
        ]
    },
    {
        id: "p8",
        name: "08 CHIC MODERN TRANSPARENT SHADES",
        category: "accessories",
        subCategory: "accessories",
        price: 150.00,
        sizes: ["O/S"],
        colors: [
            { name: "Clear Grey", hex: "#a4a7a8" },
            { name: "Champagne", hex: "#eadeca" }
        ],
        images: [
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&h=800&q=80",
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&h=800&q=80"
        ],
        description: "A futuristic eyewear silhouette shaped from hand-polished bio-acetate. Features scratch-resistant lenses with 100% UVA/UVB protection and premium five-barrel silver hinges for long-lasting durability.",
        materials: "Eco-friendly Bio-acetate frames. Carl Zeiss CR-39 lenses. 5-Barrel hinges.",
        shipping: "Express shipping. Packaged in customized vegan leather folding hardcase with micro-fiber cloth.",
        rating: 4.6,
        reviews: [
            { author: "Kira L.", rating: 4, date: "April 02, 2026", text: "Fitted well, very lightweight. Frame transparency has a beautiful tone under natural light." }
        ]
    }
];

// Mock Testimonials
const TESTIMONIALS = [
    {
        text: "“VINGHTWO has completely rewritten my wardrobe philosophy. The fabrics are beautiful, the tailoring is intentional, and the pieces feel quietly distinctive.”",
        author: "Sarah Jenkins",
        role: "Creative Director, NYC",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
        rating: 5
    },
    {
        text: "“In an era of disposable fashion, AURA feels like a return to atelier craft. The cashmere camel overcoat is easily the finest piece I've purchased in a decade.”",
        author: "Daniel Sterling",
        role: "Architect, London",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
        rating: 5
    },
    {
        text: "“The shopping experience matches the quality of the apparel. Fluid transitions, premium packaging, and next-day shipping make this my absolute favorite brand.”",
        author: "Camila Ruiz",
        role: "Fashion Consultant, Madrid",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
        rating: 5
    }
];

// Mock Instagram Feed Images
const INSTAGRAM_PHOTOS = [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&h=400&q=80"
];


// ==========================================================================
// 2. Global State Engine
// ==========================================================================
const state = {
    cart: JSON.parse(localStorage.getItem("aura_cart")) || [],
    wishlist: JSON.parse(localStorage.getItem("aura_wishlist")) || [],
    user: JSON.parse(localStorage.getItem("aura_user")) || null,
    orders: JSON.parse(localStorage.getItem("aura_orders")) || [
        {
            id: "ORD-9281A",
            date: "August 02, 2026",
            status: "Shipped", // Ordered -> Processing -> Shipped -> Delivered
            total: 360.00,
            items: [
                { id: "p1", name: "01 OVERSIZED HEAVYWEIGHT HOODIE", price: 180.00, size: "M", color: "Graphite", qty: 2, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=150&q=80" }
            ]
        }
    ],
    theme: localStorage.getItem("aura_theme") || "light",
    activeProduct: null,
    selectedCategory: null,
    supabaseUserId: localStorage.getItem("aura_supabase_uid") || null
};

// Save to LocalStorage
function saveState() {
    localStorage.setItem("aura_cart", JSON.stringify(state.cart));
    localStorage.setItem("aura_wishlist", JSON.stringify(state.wishlist));
    localStorage.setItem("aura_user", JSON.stringify(state.user));
    localStorage.setItem("aura_orders", JSON.stringify(state.orders));
    localStorage.setItem("aura_theme", state.theme);
}

// ==========================================================================
// 2b. Live Data Sync (Supabase) — admin dashboard changes appear instantly
// ==========================================================================
// PRODUCTS above is the offline/demo catalog. If supabase-config.js is present
// and configured, we replace its contents with live data from the database
// so every render function (which reads the PRODUCTS array) stays unchanged.
async function syncProductsFromSupabase() {
    if (typeof SUPABASE_CONFIGURED === "undefined" || !SUPABASE_CONFIGURED) return;
    try {
        const rows = await dbFetchActiveProducts();
        if (!rows || rows.length === 0) return;
        const mapped = rows.map(r => ({
            id: r.id,
            name: r.name,
            category: r.category,
            subCategory: r.sub_category,
            price: Number(r.price),
            stock: r.stock,
            sizes: r.sizes || [],
            colors: r.colors || [],
            images: (r.images && r.images.length) ? r.images : ["https://placehold.co/600x800?text=AURA"],
            description: r.description || "",
            materials: r.materials || "",
            shipping: r.shipping_info || "Complimentary express courier shipping.",
            rating: Number(r.rating) || 5,
            reviews: [],
            featured: !!r.is_featured
        }));
        PRODUCTS.length = 0;
        PRODUCTS.push(...mapped);
    } catch (err) {
        console.error("syncProductsFromSupabase failed, using offline catalog:", err);
    }
}

// If the person is signed in via Supabase Auth, pull their real order history.
async function syncOrdersFromSupabase() {
    if (typeof SUPABASE_CONFIGURED === "undefined" || !SUPABASE_CONFIGURED) return;
    if (!state.supabaseUserId) return;
    try {
        const rows = await dbFetchCustomerOrders(state.supabaseUserId);
        if (!rows) return;
        state.orders = rows.map(o => ({
            id: o.order_number,
            date: new Date(o.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            status: o.status,
            total: Number(o.total),
            items: (o.order_items || []).map(it => ({
                name: it.product_name, price: Number(it.price), size: it.size, color: it.color, qty: it.qty, image: it.image
            }))
        }));
        saveState();
    } catch (err) {
        console.error("syncOrdersFromSupabase failed:", err);
    }
}


// ==========================================================================
// 3. SPA Routing & Initialization
// ==========================================================================
const viewport = document.getElementById("app-viewport");
const loader = document.getElementById("page-loader");

// Parse Route and Query String parameters
function parseRoute() {
    const hash = window.location.hash || "#home";
    const parts = hash.split("?");
    const route = parts[0];
    const queryString = parts[1] || "";
    const params = {};
    
    queryString.split("&").forEach(param => {
        const [key, value] = param.split("=");
        if (key) {
            params[decodeURIComponent(key)] = decodeURIComponent(value || "");
        }
    });
    
    return { route, params };
}

// Fluid Navigation transitions
function navigateTo(hash) {
    window.location.hash = hash;
}

async function handleRouting() {
    const { route, params } = parseRoute();

    // The Home page has its own cinematic dark treatment. Keeping this state on
    // the body lets the shared header remain untouched on every other route.
    document.body.classList.toggle("home-page", route === "#home");
    
    // Add page transition class (Fade out)
    viewport.classList.add("view-exit");
    viewport.classList.add("view-exit-active");
    
    // Hide mobile navigation menu if open
    if (typeof closeMobileMenu === "function") {
        closeMobileMenu();
    }
    
    setTimeout(() => {
        // Render current template based on route
        let renderedHTML = "";
        
        switch (route) {
            case "#home":
                renderedHTML = renderHome();
                break;
            case "#shop":
                renderedHTML = renderShop(params);
                break;
            case "#categories":
                renderedHTML = renderCategories();
                break;
            case "#product":
                renderedHTML = renderProductDetails(params.id);
                break;
            case "#cart":
                renderedHTML = renderCart();
                break;
            case "#wishlist":
                renderedHTML = renderWishlist();
                break;
            case "#checkout":
                renderedHTML = renderCheckout(params.step || "1");
                break;
            case "#login":
                renderedHTML = renderLogin();
                break;
            case "#register":
                renderedHTML = renderRegister();
                break;
            case "#dashboard":
                if (!state.user) {
                    navigateTo("#login");
                    return;
                }
                renderedHTML = renderDashboard(params.panel || "overview");
                break;
            case "#contact":
                renderedHTML = renderContact();
                break;
            case "#about":
                renderedHTML = renderAbout();
                break;
            default:
                renderedHTML = renderHome(); // Fallback
        }
        
        viewport.innerHTML = renderedHTML;
        
        // Scroll back to page top smoothly
        window.scrollTo(0, 0);
        
        // Set dynamic active state on nav links
        document.querySelectorAll(".nav-link").forEach(link => {
            const linkRoute = link.getAttribute("href").split("?")[0];
            if (linkRoute === route) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
        
        // Add entry animations
        viewport.classList.remove("view-exit", "view-exit-active");
        viewport.classList.add("view-enter");
        
        // Trigger browser reflow
        void viewport.offsetHeight;
        
        viewport.classList.add("view-enter-active");
        
        setTimeout(() => {
            viewport.classList.remove("view-enter", "view-enter-active");
        }, 500);
        
        // Mount page handlers for dynamic widgets
        mountPageScripts(route, params);
        
    }, 250);
}

// Initial script binders on hash load
function mountPageScripts(route, params) {
    if (route === "#home") {
        initHomeSliders();
    } else if (route === "#shop") {
        initShopFilters(params);
    } else if (route === "#product") {
        initProductDetails(params.id);
    } else if (route === "#checkout") {
        initCheckoutScripts(params.step || "1");
    } else if (route === "#dashboard") {
        initDashboardScripts(params.panel || "overview");
    } else if (route === "#contact") {
        initContactForm();
    }
}


// ==========================================================================
// 4. Global UI Component Controls (Header, Side Drawer, Toasts, Theme)
// ==========================================================================

// Announcement loop (optional expansion)
// Toast container triggers
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${message.toUpperCase()}</span>
        <span class="toast-close">&times;</span>
    `;
    
    container.appendChild(toast);
    
    // Bind close click
    toast.querySelector(".toast-close").addEventListener("click", () => {
        toast.remove();
    });
    
    // Auto remove
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// Theme Switcher Logic
const themeToggleBtn = document.getElementById("theme-toggle");
themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    saveState();
});

// Sync visual components on init
document.documentElement.setAttribute("data-theme", state.theme);

// Header transparency on scroll
window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Cart Drawer open/close widgets
const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-drawer-overlay");

function openCartDrawer() {
    renderCartDrawerItems();
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCartDrawer() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
}

cartOpenBtn.addEventListener("click", openCartDrawer);
cartCloseBtn.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// Listen to close-drawer action class in template buttons
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("close-drawer-action") || e.target.closest(".close-drawer-action")) {
        closeCartDrawer();
    }
});

// Search overlay controller
const searchOpenBtn = document.getElementById("search-open-btn");
const searchCloseBtn = document.getElementById("search-close-btn");
const searchOverlay = document.getElementById("search-overlay");
const searchInput = document.getElementById("search-input");
const searchSubmitBtn = document.getElementById("search-submit-btn");
const suggestionsContainer = document.querySelector(".suggestion-tags");

searchOpenBtn.addEventListener("click", () => {
    searchOverlay.classList.add("open");
    setTimeout(() => searchInput.focus(), 300);
});

searchCloseBtn.addEventListener("click", () => {
    searchOverlay.classList.remove("open");
});

// Handle search search strings
function executeSearch(query) {
    if (!query) return;
    searchOverlay.classList.remove("open");
    navigateTo(`#shop?search=${encodeURIComponent(query)}`);
}

searchSubmitBtn.addEventListener("click", () => {
    executeSearch(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        executeSearch(searchInput.value);
    }
});

// Listen suggestions
suggestionsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("suggestion-tag")) {
        executeSearch(e.target.dataset.tag);
    }
});

// Mobile menu toggling
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Mobile nav overlay element (created once)
const mobileNavOverlay = document.createElement("div");
mobileNavOverlay.id = "mobile-nav-overlay";
mobileNavOverlay.setAttribute("aria-hidden", "true");
document.body.appendChild(mobileNavOverlay);

function closeMobileMenu() {
    mobileMenuToggle.classList.remove("open");
    navMenu.classList.remove("open");
    mobileNavOverlay.classList.remove("active");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = '';
}

mobileMenuToggle.addEventListener("click", () => {
    mobileMenuToggle.classList.toggle("open");
    navMenu.classList.toggle("open");
    const isOpen = navMenu.classList.contains("open");
    mobileNavOverlay.classList.toggle("active", isOpen);
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
});

mobileNavOverlay.addEventListener("click", closeMobileMenu);

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    searchOverlay.classList.remove("open");
    closeCartDrawer();
    closeMobileMenu();
});

// Shopping Cart state updates
function updateCartBadges() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").innerText = totalQty;
    document.getElementById("cart-drawer-count").innerText = totalQty;
}

function updateWishlistBadge() {
    document.getElementById("wishlist-count").innerText = state.wishlist.length;
}

// Add item to cart
function addItemToCart(id, size, color, qty = 1, silent = false) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    
    // Check if duplicate color + size exists in cart
    const existingIndex = state.cart.findIndex(item => item.id === id && item.size === size && item.color === color);
    
    if (existingIndex > -1) {
        state.cart[existingIndex].qty += qty;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            size: size,
            color: color,
            qty: qty,
            image: product.images[0]
        });
    }
    
    saveState();
    updateCartBadges();
    
    if (!silent) {
        showToast("Added item to bag");
        openCartDrawer();
    }
}

// Toggle Wishlist status
function toggleProductWishlist(id) {
    const index = state.wishlist.indexOf(id);
    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast("Removed from wishlist", "info");
    } else {
        state.wishlist.push(id);
        showToast("Saved to wishlist");
    }
    saveState();
    updateWishlistBadge();
    
    // update buttons visually in active viewports
    document.querySelectorAll(`.product-wishlist-toggle[data-id="${id}"]`).forEach(btn => {
        btn.classList.toggle("active");
    });
}

// Adjust cart drawer quantities
function renderCartDrawerItems() {
    const container = document.getElementById("cart-drawer-items");
    const footer = document.getElementById("cart-drawer-footer");
    
    if (state.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-message">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <p>YOUR CART IS CURRENTLY EMPTY</p>
                <button class="btn btn-primary close-drawer-action" id="start-shopping-btn">START SHOPPING</button>
            </div>
        `;
        footer.style.display = "none";
        
        // Progress defaults
        document.getElementById("shipping-progress-text").innerText = "Spend $300 for Free Shipping";
        document.getElementById("shipping-progress-fill").style.width = "0%";
        return;
    }
    
    footer.style.display = "block";
    
    let html = "";
    let subtotal = 0;
    
    state.cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        html += `
            <div class="cart-drawer-item">
                <img class="cart-item-img" src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div>
                        <h4>${item.name}</h4>
                        <div class="cart-item-meta">Size: ${item.size} / Color: ${item.color}</div>
                    </div>
                    <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    <div class="cart-item-qty-container">
                        <div class="qty-control">
                            <button class="cart-qty-minus" data-index="${index}">&minus;</button>
                            <span>${item.qty}</span>
                            <button class="cart-qty-plus" data-index="${index}">&plus;</button>
                        </div>
                        <span class="cart-item-remove" data-index="${index}">REMOVE</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    document.getElementById("cart-drawer-subtotal").innerText = `$${subtotal.toFixed(2)}`;
    
    // Free Shipping Progress
    const target = 300;
    const progress = Math.min((subtotal / target) * 100, 100);
    const fill = document.getElementById("shipping-progress-fill");
    const progressText = document.getElementById("shipping-progress-text");
    
    fill.style.width = `${progress}%`;
    if (subtotal >= target) {
        progressText.innerText = "YOUR ORDER QUALIFIES FOR COMPLIMENTARY EXPRESS SHIPPING!";
        document.getElementById("cart-drawer-shipping").innerText = "FREE";
    } else {
        progressText.innerText = `SPEND $${(target - subtotal).toFixed(2)} MORE FOR COMPLIMENTARY SHIPPING`;
        document.getElementById("cart-drawer-shipping").innerText = "CALCULATED AT CHECKOUT";
    }
    
    // Bind listeners inside cart drawer
    container.querySelectorAll(".cart-qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index);
            if (state.cart[idx].qty > 1) {
                state.cart[idx].qty--;
                saveState();
                updateCartBadges();
                renderCartDrawerItems();
                if (window.location.hash.startsWith("#cart")) {
                    viewport.innerHTML = renderCart();
                }
            }
        });
    });
    
    container.querySelectorAll(".cart-qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index);
            state.cart[idx].qty++;
            saveState();
            updateCartBadges();
            renderCartDrawerItems();
            if (window.location.hash.startsWith("#cart")) {
                viewport.innerHTML = renderCart();
            }
        });
    });
    
    container.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index);
            state.cart.splice(idx, 1);
            saveState();
            updateCartBadges();
            renderCartDrawerItems();
            showToast("Item removed from bag", "info");
            if (window.location.hash.startsWith("#cart")) {
                viewport.innerHTML = renderCart();
            }
        });
    });
}

// Start Shopping link
document.addEventListener("click", (e) => {
    if (e.target.id === "start-shopping-btn") {
        closeCartDrawer();
        navigateTo("#shop");
    }
});


// ==========================================================================
// 5. Template Renders (All 13 Required SPA Views)
// ==========================================================================

// Card template generator helper
function generateProductCardHTML(product) {
    const isWished = state.wishlist.includes(product.id);
    const sizeString = (product.sizes || []).join(", ") || "ONE SIZE";
    const category = product.category || "collection";
    const subCategory = product.subCategory || "edition";
    const images = (product.images && product.images.length) ? product.images : ["https://placehold.co/600x800?text=VINGHTWO"];
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-card-img-wrapper">
                <a href="#product?id=${product.id}">
                    <img class="product-card-img primary-img" src="${images[0]}" alt="${product.name}" loading="lazy">
                    <img class="product-card-img secondary-img" src="${images[1] || images[0]}" alt="${product.name}" loading="lazy">
                </a>
                
                ${product.price > 300 ? '<span class="product-badge">EXCLUSIF</span>' : ''}
                
                <button class="product-wishlist-toggle ${isWished ? 'active' : ''}" data-id="${product.id}" aria-label="Add to Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                
                <div class="product-card-actions">
                    <a href="#product?id=${product.id}" class="btn btn-secondary btn-quickview">VIEW PIECE</a>
                    <button class="btn btn-primary btn-quickadd" data-id="${product.id}">QUICK ADD</button>
                </div>
            </div>
            <div class="product-card-info">
                <span class="product-card-category">${category.toUpperCase()} / ${subCategory.toUpperCase()}</span>
                <h3 class="product-card-title"><a href="#product?id=${product.id}">${product.name}</a></h3>
                <span class="product-card-price">$${product.price.toFixed(2)}</span>
                <span class="product-card-sizes">SIZES: ${sizeString}</span>
            </div>
        </div>
    `;
}

// --------------------------------------------------------------------------
// PAGE: A. Home View
// --------------------------------------------------------------------------
function renderHomeLegacy() {
    const featured = PRODUCTS.slice(0, 4);
    const bestSellers = PRODUCTS.slice(2, 6);
    const newArrivals = PRODUCTS.slice(4, 8);
    const trending = [PRODUCTS[1], PRODUCTS[3], PRODUCTS[6], PRODUCTS[0]];
    
    // Featured Cards Grid
    const featuredGridHTML = featured.map(p => generateProductCardHTML(p)).join("");
    
    // Carousel Slide track renders
    const bestSellersTrack = bestSellers.map(p => `<div class="carousel-slide">${generateProductCardHTML(p)}</div>`).join("");
    const newArrivalsTrack = newArrivals.map(p => `<div class="carousel-slide">${generateProductCardHTML(p)}</div>`).join("");
    const trendingTrack = trending.map(p => `<div class="carousel-slide">${generateProductCardHTML(p)}</div>`).join("");

    // Testimonials
    const testimonialHTML = TESTIMONIALS.map((t, idx) => `
        <div class="testimonial-card ${idx === 0 ? 'active' : ''}" data-index="${idx}">
            <div class="testimonial-stars">
                ${'★'.repeat(t.rating)}
            </div>
            <blockquote class="testimonial-text">${t.text}</blockquote>
            <div class="testimonial-author">
                <img class="testimonial-avatar" src="${t.avatar}" alt="${t.author}">
                <div class="testimonial-info">
                    <h4>${t.author}</h4>
                    <p>${t.role}</p>
                </div>
            </div>
        </div>
    `).join("");

    const dotsHTML = TESTIMONIALS.map((t, idx) => `
        <span class="dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
    `).join("");

    // Instagram Grid
    const instagramGridHTML = INSTAGRAM_PHOTOS.map(img => `
        <div class="instagram-item">
            <img src="${img}" alt="Editorial Lifestyle photo" loading="lazy">
            <div class="instagram-overlay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </div>
        </div>
    `).join("");

    return `
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="hero-background">
                <!-- Fallback premium fashion image -->
                <img class="hero-media" src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80" alt="High Fashion Editorial Background">
            </div>
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <span class="hero-subtitle">REDEFINING LUXURY TAILORING</span>
                <h1 class="hero-title">REDEFINING MODERN FASHION</h1>
                <p class="hero-description">Timeless architectural silhouettes. Made from organically sourced, meticulously crafted premium fabrics.</p>
                <div class="hero-actions">
                    <a href="#shop" class="btn">DISCOVER COLLECTION</a>
                </div>
            </div>
        </section>

        <!-- Brand Philosophy -->
        <section class="section-padding">
            <div class="container">
                <div class="philosophy-grid">
                    <div class="philosophy-info">
                        <span class="uppercase letter-spacing-lg" style="color: var(--accent); font-weight: 500; font-size: 0.8rem; display: block; margin-bottom: 12px;">ATELIER MANIFESTO</span>
                        <h3>THE ART OF STRUCTURED ELEGANCE</h3>
                        <p>Confidence, creativity, elegance, and premium craftsmanship are the foundations of AURA. We produce garments characterized by sharp lines, raw canvas textiles, and structured silhouettes that are intended to be worn for generations.</p>
                        <p>Our circular atelier model focuses entirely on organic certified cotton, recycled fibers, and ethical local production houses. This is luxury with an uncompromising focus on execution.</p>
                        <a href="#about" class="btn btn-secondary">OUR ATELIER JOURNAL</a>
                    </div>
                    <div class="philosophy-media">
                        <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" alt="Suit and tailoring details" loading="lazy">
                    </div>
                </div>
            </div>
        </section>

        <!-- Categories Hub -->
        <section class="section-padding" style="background-color: var(--bg-secondary);">
            <div class="container">
                <div class="section-header">
                    <h2>SHOP BY CATEGORY</h2>
                    <p>CURATED CORE COLLECTIONS</p>
                </div>
                <div class="categories-grid">
                    <div class="category-card">
                        <img class="category-img" src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&h=800&q=80" alt="Men's collection" loading="lazy">
                        <div class="category-overlay">
                            <h3>MEN</h3>
                            <a href="#shop?category=men" class="category-btn">DISCOVER MEN</a>
                        </div>
                    </div>
                    <div class="category-card">
                        <img class="category-img" src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&h=800&q=80" alt="Women's collection" loading="lazy">
                        <div class="category-overlay">
                            <h3>WOMEN</h3>
                            <a href="#shop?category=women" class="category-btn">DISCOVER WOMEN</a>
                        </div>
                    </div>
                    <div class="category-card">
                        <img class="category-img" src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&h=800&q=80" alt="Accessories collection" loading="lazy">
                        <div class="category-overlay">
                            <h3>ACCESSORIES</h3>
                            <a href="#shop?category=accessories" class="category-btn">DISCOVER ACCESSORIES</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Collection -->
        <section class="section-padding">
            <div class="container">
                <div class="section-header">
                    <h2>FEATURED HIGHLIGHTS</h2>
                    <p>MUST-HAVE WARDROBE ANCHORS</p>
                </div>
                <div class="products-grid">
                    ${featuredGridHTML}
                </div>
            </div>
        </section>

        <!-- Carousel: Best Sellers -->
        <section class="section-padding" style="background-color: var(--bg-secondary);">
            <div class="container">
                <div class="section-header">
                    <h2>BEST SELLERS</h2>
                    <p>PIECES IN HIGH DEMAND</p>
                </div>
                <div class="carousel-slider-container" id="bestsellers-slider">
                    <button class="carousel-nav-btn prev" aria-label="Previous">&larr;</button>
                    <button class="carousel-nav-btn next" aria-label="Next">&rarr;</button>
                    <div class="carousel-track">
                        ${bestSellersTrack}
                    </div>
                </div>
            </div>
        </section>

        <!-- Kinetic Promotional Banner -->
        <section class="promo-banner">
            <div class="promo-banner-ticker">
                <div class="ticker-track">
                    <span class="ticker-item">ARCHIVAL DROP AUGUST 2026 &mdash;</span>
                    <span class="ticker-item">COMPLIMENTARY SHIPPING GLOBALLY OVER $300 &mdash;</span>
                    <span class="ticker-item">10% OFF ON NEW NEWSLETTER SIGNUPS &mdash;</span>
                    <span class="ticker-item">ARCHIVAL DROP AUGUST 2026 &mdash;</span>
                    <span class="ticker-item">COMPLIMENTARY SHIPPING GLOBALLY OVER $300 &mdash;</span>
                    <span class="ticker-item">10% OFF ON NEW NEWSLETTER SIGNUPS &mdash;</span>
                </div>
            </div>
            <div class="promo-content">
                <span class="promo-tag">LIMITED SPECIAL ACCESS</span>
                <h2 class="promo-title">15% ATELIER BUNDLE ADVANTAGE</h2>
                <p class="promo-text">Elevate your entire structural look. Select any structured mocktop combined with a signature layer-piece or trousers and receive automated premium discount checkout benefits.</p>
                <a href="#shop" class="btn btn-primary">UNLOCK ARCHIVE SAVINGS</a>
            </div>
        </section>

        <!-- Carousel: New Arrivals -->
        <section class="section-padding">
            <div class="container">
                <div class="section-header">
                    <h2>NEW ARRIVALS</h2>
                    <p>FRESH FROM THE WORKSHOP</p>
                </div>
                <div class="carousel-slider-container" id="newarrivals-slider">
                    <button class="carousel-nav-btn prev" aria-label="Previous">&larr;</button>
                    <button class="carousel-nav-btn next" aria-label="Next">&rarr;</button>
                    <div class="carousel-track">
                        ${newArrivalsTrack}
                    </div>
                </div>
            </div>
        </section>

        <!-- Carousel: Trending Now -->
        <section class="section-padding" style="background-color: var(--bg-secondary);">
            <div class="container">
                <div class="section-header">
                    <h2>TRENDING NOW</h2>
                    <p>SEASONS LEADING SELECTIONS</p>
                </div>
                <div class="carousel-slider-container" id="trending-slider">
                    <button class="carousel-nav-btn prev" aria-label="Previous">&larr;</button>
                    <button class="carousel-nav-btn next" aria-label="Next">&rarr;</button>
                    <div class="carousel-track">
                        ${trendingTrack}
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section class="section-padding">
            <div class="container">
                <div class="section-header">
                    <h2>CLIENT VOICES</h2>
                    <p>EXCEPTIONAL SATISFACTION</p>
                </div>
                <div class="testimonials-slider">
                    ${testimonialHTML}
                    <div class="testimonial-dots">
                        ${dotsHTML}
                    </div>
                </div>
            </div>
        </section>

        <!-- Instagram Gallery -->
        <section class="section-padding" style="padding-bottom: 0;">
            <div class="container" style="max-width: 100%; padding: 0;">
                <div class="section-header" style="padding: 0 20px;">
                    <h2>INSTAGRAM JOURNAL</h2>
                    <p>#AURASTUDIO LIFESTYLE</p>
                </div>
                <div class="instagram-grid">
                    ${instagramGridHTML}
                </div>
            </div>
        </section>
    `;
}

// Initializing home page components
function initHomeSliders() {
    // 1. Setup Carousels
    const sliderIds = ["bestsellers-slider", "newarrivals-slider", "trending-slider"];
    sliderIds.forEach(id => {
        const slider = document.getElementById(id);
        if (!slider) return;
        
        const track = slider.querySelector(".carousel-track");
        const prevBtn = slider.querySelector(".prev");
        const nextBtn = slider.querySelector(".next");
        
        let position = 0;
        const slideWidth = 330; // slide width + margin
        
        nextBtn.addEventListener("click", () => {
            const maxScroll = track.scrollWidth - slider.offsetWidth + 20;
            if (Math.abs(position) < maxScroll) {
                position -= slideWidth;
                track.style.transform = `translateX(${position}px)`;
            }
        });
        
        prevBtn.addEventListener("click", () => {
            if (position < 0) {
                position += slideWidth;
                track.style.transform = `translateX(${position}px)`;
            }
        });
    });
    
    // 2. Setup Testimonials Slider
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const dots = document.querySelectorAll(".testimonial-dots .dot");
    
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const idx = parseInt(dot.dataset.index);
            
            // Toggle active card
            testimonialCards.forEach(card => {
                if (parseInt(card.dataset.index) === idx) {
                    card.classList.add("active");
                } else {
                    card.classList.remove("active");
                }
            });
            
            // Toggle active dot
            dots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
        });
    });
    
    // 3. Bind Quick Add buttons
    document.querySelectorAll(".btn-quickadd").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const id = btn.dataset.id;
            const product = PRODUCTS.find(p => p.id === id);
            if (product) {
                addItemToCart(product.id, product.sizes[0], product.colors[0].name, 1);
            }
        });
    });
    
    // 4. Bind Wishlist Toggles
    document.querySelectorAll(".product-wishlist-toggle").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleProductWishlist(btn.dataset.id);
        });
    });

    // Purposeful, one-time scroll reveals for the redesigned Home experience.
    const revealItems = document.querySelectorAll(".home-reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14 });
        revealItems.forEach(item => observer.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add("is-visible"));
    }

    document.querySelectorAll("[data-home-scroll]").forEach(button => {
        button.addEventListener("click", () => {
            document.getElementById(button.dataset.homeScroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

// --------------------------------------------------------------------------
// HOME REDESIGN: light, editorial premium fashion layout.
// Preserves product-card markup/behaviour (wishlist, quick add, links) so
// cart/wishlist/product-detail flows keep working unchanged from here.
// --------------------------------------------------------------------------
function renderHome() {
    // "New In": prefer featured products, fall back to the full catalog —
    // these are the real products already defined in PRODUCTS (no mock data).
    const featuredPool = PRODUCTS.filter(product => product.featured).length
        ? PRODUCTS.filter(product => product.featured)
        : PRODUCTS;
    const newInProducts = featuredPool.slice(0, 8);
    const newInGridHTML = newInProducts.length
        ? newInProducts.map(product => generateProductCardHTML(product)).join("")
        : `<div style="padding:60px 20px;color:#999;"><p style="letter-spacing:.12em;font-size:.85rem;">COLLECTION LOADING — PLEASE REFRESH</p></div>`;

    // The hero is marketing/editorial imagery (two models, campaign feel) — deliberately
    // NOT a single isolated product photo, so it's kept separate from the product catalog.
    const heroImage = "hero.png";

    return `
        <div class="vt-home">
            <section class="vt-hero" aria-labelledby="vt-hero-title">
                <div class="vt-hero-inner">
                    <div class="vt-hero-text home-reveal">
                        <h1 id="vt-hero-title">Built<br>Different</h1>
                        <p class="vt-hero-copy">Elevated Tunisian streetwear.<br>Made for every culture, every build.</p>
                        <a class="vt-hero-cta" href="#shop">SHOP COLLECTION <span>&rarr;</span></a>
                        <div class="vt-hero-slide-index" aria-hidden="true"><i></i> 01 / 03</div>
                    </div>
                    <div class="vt-hero-media home-reveal">
                        <img src="${heroImage}" alt="VINGHTWO campaign look — two models wearing the collection" loading="eager">
                    </div>
                </div>
            </section>

            <section class="vt-newin" id="featured">
                <div class="vt-section-inner">
                    <div class="vt-newin-head home-reveal">
                        <h2>New In</h2>
                        <a href="#shop" class="vt-link">VIEW ALL <span>&rarr;</span></a>
                    </div>
                    <div class="vt-newin-track home-reveal">${newInGridHTML}</div>
                </div>
            </section>
        </div>
    `;
}

// --------------------------------------------------------------------------
// PAGE: B. Shop View
// --------------------------------------------------------------------------
function renderShop(params) {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="section-header">
                <h2>COLLECTION SHOP</h2>
                <p>EXPLORE ARCHIVAL SILHOUETTES</p>
            </div>
            
            <div class="shop-page-wrapper">
                <!-- Sidebar Filters -->
                <aside class="shop-sidebar" id="shop-sidebar">
                    <!-- Category -->
                    <div class="filter-group">
                        <div class="filter-title">
                            <span>CATEGORY</span>
                            <span class="filter-indicator">&minus;</span>
                        </div>
                        <div class="filter-options">
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="category" value="men" ${params.category === "men" ? "checked" : ""}>
                                MEN
                            </label>
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="category" value="women" ${params.category === "women" ? "checked" : ""}>
                                WOMEN
                            </label>
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="category" value="accessories" ${params.category === "accessories" ? "checked" : ""}>
                                ACCESSORIES
                            </label>
                        </div>
                    </div>
                    
                    <!-- Sub category -->
                    <div class="filter-group">
                        <div class="filter-title">
                            <span>TYPE</span>
                            <span class="filter-indicator">&plus;</span>
                        </div>
                        <div class="filter-options">
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="subCategory" value="outerwear">
                                OUTERWEAR
                            </label>
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="subCategory" value="tops">
                                TOPS
                            </label>
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="subCategory" value="bottoms">
                                BOTTOMS
                            </label>
                            <label class="filter-checkbox-label">
                                <input type="checkbox" name="subCategory" value="shoes">
                                SHOES
                            </label>
                        </div>
                    </div>

                    <!-- Size options -->
                    <div class="filter-group">
                        <div class="filter-title">
                            <span>SIZE</span>
                            <span class="filter-indicator">&plus;</span>
                        </div>
                        <div class="filter-options" style="flex-direction: row; flex-wrap: wrap; gap: 8px;">
                            <button class="size-btn size-filter-btn" data-size="XS">XS</button>
                            <button class="size-btn size-filter-btn" data-size="S">S</button>
                            <button class="size-btn size-filter-btn" data-size="M">M</button>
                            <button class="size-btn size-filter-btn" data-size="L">L</button>
                            <button class="size-btn size-filter-btn" data-size="XL">XL</button>
                        </div>
                    </div>

                    <!-- Price Filter slider -->
                    <div class="filter-group">
                        <div class="filter-title">
                            <span>PRICE LIMIT</span>
                            <span class="filter-indicator">&minus;</span>
                        </div>
                        <div class="filter-options" style="padding-top: 10px;">
                            <input type="range" id="price-limit-range" min="100" max="800" step="50" value="800" style="width:100%; accent-color:var(--text-primary);">
                            <div style="display:flex; justify-content:space-between; font-size: 0.8rem; margin-top:8px;">
                                <span>$100</span>
                                <span id="price-limit-val" style="font-weight: 500;">$800</span>
                            </div>
                        </div>
                    </div>
                </aside>
                
                <!-- Main Products list -->
                <div class="shop-main-content">
                    <div class="shop-toolbar">
                        <div class="shop-toolbar-results">
                            SHOWING <span id="shop-results-count">0</span> RESULTS
                        </div>
                        <div class="shop-toolbar-sorting">
                            <span>SORT BY</span>
                            <select class="sort-select" id="shop-sorting-select">
                                <option value="default">FEATURED</option>
                                <option value="price-low">PRICE: LOW TO HIGH</option>
                                <option value="price-high">PRICE: HIGH TO LOW</option>
                                <option value="rating">TOP RATED</option>
                            </select>
                        </div>
                    </div>
                    
                    <!-- Responsive Grid -->
                    <div class="products-grid" id="shop-products-grid">
                        <!-- Rendered by JS filter loops -->
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initShopFilters(params) {
    const grid = document.getElementById("shop-products-grid");
    const countDisplay = document.getElementById("shop-results-count");
    const sortSelect = document.getElementById("shop-sorting-select");
    const priceRange = document.getElementById("price-limit-range");
    const priceVal = document.getElementById("price-limit-val");
    
    let activeCategories = params.category ? [params.category] : [];
    let activeTypes = [];
    let activeSize = null;
    let maxPrice = 800;
    let currentSort = "default";
    let searchQuery = params.search || "";
    
    // Set checkboxes based on parameters
    document.querySelectorAll('#shop-sidebar input[name="category"]').forEach(box => {
        box.addEventListener("change", () => {
            activeCategories = Array.from(document.querySelectorAll('#shop-sidebar input[name="category"]:checked')).map(b => b.value);
            filterAndRender();
        });
    });
    
    document.querySelectorAll('#shop-sidebar input[name="subCategory"]').forEach(box => {
        box.addEventListener("change", () => {
            activeTypes = Array.from(document.querySelectorAll('#shop-sidebar input[name="subCategory"]:checked')).map(b => b.value);
            filterAndRender();
        });
    });
    
    // Size button triggers
    document.querySelectorAll(".size-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.classList.contains("active")) {
                btn.classList.remove("active");
                activeSize = null;
            } else {
                document.querySelectorAll(".size-filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                activeSize = btn.dataset.size;
            }
            filterAndRender();
        });
    });
    
    // Price range triggers
    priceRange.addEventListener("input", (e) => {
        maxPrice = parseInt(e.target.value);
        priceVal.innerText = `$${maxPrice}`;
        filterAndRender();
    });
    
    // Sorting trigger
    sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        filterAndRender();
    });
    
    // Main filter function
    function filterAndRender() {
        // Show Skeleton loaders first for luxury feel
        grid.innerHTML = Array(4).fill(0).map(() => `
            <div class="product-card">
                <div class="product-card-img-wrapper skeleton skeleton-image"></div>
                <div class="product-card-info">
                    <div class="skeleton skeleton-text" style="width: 40%"></div>
                    <div class="skeleton skeleton-text" style="width: 80%"></div>
                    <div class="skeleton skeleton-text" style="width: 30%"></div>
                </div>
            </div>
        `).join("");
        
        setTimeout(() => {
            let filtered = PRODUCTS.filter(p => {
                // Category Filter
                if (activeCategories.length > 0 && !activeCategories.includes(p.category)) return false;
                // SubCategory Type
                if (activeTypes.length > 0 && !activeTypes.includes(p.subCategory)) return false;
                // Size filter
                if (activeSize && !p.sizes.includes(activeSize)) return false;
                // Price limit
                if (p.price > maxPrice) return false;
                // Search query
                if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
                
                return true;
            });
            
            // Apply sorting
            if (currentSort === "price-low") {
                filtered.sort((a, b) => a.price - b.price);
            } else if (currentSort === "price-high") {
                filtered.sort((a, b) => b.price - a.price);
            } else if (currentSort === "rating") {
                filtered.sort((a, b) => b.rating - a.rating);
            }
            
            countDisplay.innerText = filtered.length;
            
            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                        <p style="font-size: 1.1rem; letter-spacing: 0.1em; margin-bottom: 20px;">NO PRODUCTS FOUND MATCHING YOUR SELECTION</p>
                        <button class="btn btn-secondary" id="clear-filters-btn">CLEAR FILTERS</button>
                    </div>
                `;
                document.getElementById("clear-filters-btn")?.addEventListener("click", () => {
                    activeCategories = [];
                    activeTypes = [];
                    activeSize = null;
                    maxPrice = 800;
                    searchQuery = "";
                    priceRange.value = 800;
                    priceVal.innerText = "$800";
                    document.querySelectorAll('#shop-sidebar input[type="checkbox"]').forEach(box => box.checked = false);
                    document.querySelectorAll(".size-filter-btn").forEach(b => b.classList.remove("active"));
                    filterAndRender();
                });
                return;
            }
            
            grid.innerHTML = filtered.map(p => generateProductCardHTML(p)).join("");
            
            // Re-bind actions inside cards
            document.querySelectorAll(".btn-quickadd").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    e.preventDefault();
                    const pid = btn.dataset.id;
                    const prod = PRODUCTS.find(p => p.id === pid);
                    addItemToCart(prod.id, prod.sizes[0], prod.colors[0].name, 1);
                });
            });
            
            document.querySelectorAll(".product-wishlist-toggle").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleProductWishlist(btn.dataset.id);
                });
            });
            
        }, 300);
    }
    
    // Initial run
    filterAndRender();
    
    // Filter collapsible titles
    document.querySelectorAll(".filter-title").forEach(title => {
        title.addEventListener("click", () => {
            const group = title.parentElement;
            const options = group.querySelector(".filter-options");
            const indicator = title.querySelector(".filter-indicator");
            
            if (options.style.display === "none") {
                options.style.display = "flex";
                indicator.innerHTML = "&minus;";
            } else {
                options.style.display = "none";
                indicator.innerHTML = "&plus;";
            }
        });
    });
}

// --------------------------------------------------------------------------
// PAGE: C. Product Details View
// --------------------------------------------------------------------------
function renderProductDetails(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return `<div class="container section-padding" style="margin-top:50px; text-align:center;"><h2>Product Not Found</h2><a href="#shop" class="btn btn-primary">BACK TO SHOP</a></div>`;
    
    // Selected states
    const defaultColor = product.colors[0].name;
    const defaultSize = product.sizes[0];
    
    // Generate related products (excluding self)
    const related = PRODUCTS.filter(p => p.id !== product.id && (p.category === product.category || p.subCategory === product.subCategory)).slice(0, 3);
    const relatedCardsHTML = related.map(p => generateProductCardHTML(p)).join("");
    
    // Bundle builders: Buy with Accessories (サングラス or boots)
    const crossProduct = PRODUCTS.find(p => p.id === "p8") || PRODUCTS[0];
    
    // Render images thumbs
    const thumbsHTML = product.images.map((img, idx) => `
        <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-index="${idx}">
            <img src="${img}" alt="${product.name} thumbnail ${idx}">
        </div>
    `).join("");

    // Star reviews metrics
    const starHTML = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    
    // Review list item templates
    const reviewsHTML = product.reviews.map(r => `
        <div style="border-bottom:1px solid var(--border-color); padding: 24px 0;">
            <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                <div>
                    <h5 style="font-weight:600; font-family:var(--font-sans); font-size:0.85rem;">${r.author}</h5>
                    <span style="color:var(--accent); font-size:0.75rem;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                </div>
                <span style="font-size:0.75rem; color:var(--text-muted);">${r.date}</span>
            </div>
            <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.7;">${r.text}</p>
        </div>
    `).join("");

    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="product-details-grid">
                
                <!-- Left: Galleries -->
                <div class="product-gallery">
                    <div class="gallery-thumbnails">
                        ${thumbsHTML}
                    </div>
                    <div class="gallery-main-viewport" id="gallery-main-viewport">
                        <img class="gallery-main-image" id="gallery-main-image" src="${product.images[0]}" alt="${product.name}">
                    </div>
                </div>
                
                <!-- Right: Details Info -->
                <div class="product-details-info">
                    <div>
                        <span class="details-category">${product.category} / ${product.subCategory}</span>
                        <h1 class="details-title">${product.name}</h1>
                        <div class="details-price">$${product.price.toFixed(2)}</div>
                    </div>
                    
                    <div class="details-rating">
                        <span class="stars">${starHTML}</span>
                        <span>(${product.reviews.length} CLIENT REVIEWS)</span>
                    </div>
                    
                    <p class="details-description">${product.description}</p>
                    
                    <!-- Color Swatches -->
                    <div class="option-selector-group">
                        <div class="option-selector-header">
                            <span>COLOR: <strong id="selected-color-label">${defaultColor.toUpperCase()}</strong></span>
                        </div>
                        <div class="color-swatch-list">
                            ${product.colors.map((c, i) => `
                                <div class="color-swatch ${i === 0 ? 'active' : ''}" data-name="${c.name}" style="background-color: ${c.hex};" title="${c.name}"></div>
                            `).join("")}
                        </div>
                    </div>
                    
                    <!-- Size buttons -->
                    <div class="option-selector-group">
                        <div class="option-selector-header">
                            <span>SIZE: <strong id="selected-size-label">${defaultSize}</strong></span>
                            <span class="size-chart-link" id="size-chart-trigger">SIZE CHART</span>
                        </div>
                        <div class="size-selector-options">
                            ${product.sizes.map((s, i) => `
                                <button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
                            `).join("")}
                        </div>
                    </div>
                    
                    <!-- Quantity + Cart Actions -->
                    <div class="buy-actions-wrapper">
                        <div class="detail-qty-select">
                            <button id="qty-minus-btn">&minus;</button>
                            <span id="detail-qty-val">1</span>
                            <button id="qty-plus-btn">&plus;</button>
                        </div>
                        <button class="btn btn-primary" id="add-to-bag-btn">ADD TO BAG</button>
                    </div>
                    
                    <!-- Product details dropdown/accordions -->
                    <div class="detail-accordions">
                        <div class="accordion-tab active">
                            <div class="accordion-trigger">
                                <span>COMPOSITION & CARE</span>
                                <span class="accordion-icon">&plus;</span>
                            </div>
                            <div class="accordion-content" style="max-height: 200px;">
                                <p>${product.materials}</p>
                            </div>
                        </div>
                        <div class="accordion-tab">
                            <div class="accordion-trigger">
                                <span>EXPRESS SHIPPING & RETURNS</span>
                                <span class="accordion-icon">&plus;</span>
                            </div>
                            <div class="accordion-content">
                                <p>${product.shipping}</p>
                                <p style="margin-top:8px;">Returns are complimentary on all items within 14 days of receipt. Standard hygiene seals must remain unbroken.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Frequently bought together -->
            <div class="bundle-builder">
                <h3 style="font-size: 1rem; border-bottom:1px solid var(--border-color); padding-bottom: 12px;">FREQUENTLY BOUGHT TOGETHER</h3>
                <div class="bundle-items">
                    <!-- Current item -->
                    <div class="bundle-item-box">
                        <img class="bundle-img" src="${product.images[0]}" alt="${product.name}">
                        <div class="bundle-item-info">
                            <div class="bundle-item-title">${product.name.substring(0, 18)}...</div>
                            <div class="bundle-item-price">$${product.price.toFixed(2)}</div>
                        </div>
                    </div>
                    <span class="bundle-plus">&plus;</span>
                    <!-- Cross item -->
                    <div class="bundle-item-box">
                        <img class="bundle-img" src="${crossProduct.images[0]}" alt="${crossProduct.name}">
                        <div class="bundle-item-info">
                            <div class="bundle-item-title">${crossProduct.name.substring(0, 18)}...</div>
                            <div class="bundle-item-price">$${crossProduct.price.toFixed(2)}</div>
                        </div>
                    </div>
                    <div style="margin-left: auto;">
                        <button class="btn btn-primary btn-sm" id="bundle-add-btn">ADD BOTH TO BAG - $${(product.price + crossProduct.price).toFixed(2)}</button>
                    </div>
                </div>
            </div>

            <!-- Customer Reviews list -->
            <div style="margin-top:80px; border-top:1px solid var(--border-color); padding-top:60px;">
                <h3 style="font-size:1.2rem; margin-bottom:30px;">CLIENT FEEDBACK</h3>
                <div style="display:grid; grid-template-columns: 0.8fr 1.2fr; gap:60px;">
                    <div>
                        <!-- Left overview -->
                        <div style="font-size: 3rem; font-weight:600; line-height:1;">${product.rating.toFixed(1)}</div>
                        <div style="color:var(--accent); font-size:1.1rem; margin:10px 0;">${starHTML}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Based on ${product.reviews.length} reviews</div>
                        
                        <!-- Review Form simulation -->
                        <div style="margin-top:40px;">
                            <h4 style="font-size:0.85rem; margin-bottom:15px;">Write a Review</h4>
                            <form id="write-review-form" style="display:flex; flex-direction:column; gap:12px;">
                                <input type="text" placeholder="YOUR NAME" style="border:1px solid var(--border-color); padding:10px; font-size:0.8rem; background:var(--bg-primary); color:var(--text-primary);" required>
                                <select style="border:1px solid var(--border-color); padding:10px; font-size:0.8rem; background:var(--bg-primary); color:var(--text-primary);">
                                    <option value="5">5 STARS</option>
                                    <option value="4">4 STARS</option>
                                    <option value="3">3 STARS</option>
                                    <option value="2">2 STARS</option>
                                    <option value="1">1 STAR</option>
                                </select>
                                <textarea placeholder="YOUR REVIEW DETAILS..." rows="4" style="border:1px solid var(--border-color); padding:10px; font-size:0.8rem; resize:none; background:var(--bg-primary); color:var(--text-primary);" required></textarea>
                                <button type="submit" class="btn btn-primary btn-sm">SUBMIT REVIEW</button>
                            </form>
                        </div>
                    </div>
                    <div>
                        <!-- Right List -->
                        <div id="reviews-list-viewport">
                            ${reviewsHTML}
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Related products -->
            <div style="margin-top:100px; border-top: 1px solid var(--border-color); padding-top: 80px;">
                <div class="section-header">
                    <h2>RELATED CODES</h2>
                    <p>COMPLIMENTARY ACCESSORIES & STYLES</p>
                </div>
                <div class="products-grid">
                    ${relatedCardsHTML}
                </div>
            </div>
        </div>
    `;
}

function initProductDetails(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const mainImg = document.getElementById("gallery-main-image");
    const colorLabel = document.getElementById("selected-color-label");
    const sizeLabel = document.getElementById("selected-size-label");
    const qtyVal = document.getElementById("detail-qty-val");
    
    let selectedColor = product.colors[0].name;
    let selectedSize = product.sizes[0];
    let selectedQty = 1;
    
    // Thumbnail gallery selector logic
    document.querySelectorAll(".gallery-thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            const idx = parseInt(thumb.dataset.index);
            mainImg.src = product.images[idx];
            document.querySelectorAll(".gallery-thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
        });
    });
    
    // Zoom on Hover mapping variables
    const mainViewport = document.getElementById("gallery-main-viewport");
    mainViewport.addEventListener("mousemove", (e) => {
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mainImg.style.transformOrigin = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
    });
    
    mainViewport.addEventListener("mouseleave", () => {
        mainImg.style.transformOrigin = "center center";
    });
    
    // Color Swatches Selection
    document.querySelectorAll(".color-swatch").forEach(swatch => {
        swatch.addEventListener("click", () => {
            document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
            swatch.classList.add("active");
            selectedColor = swatch.dataset.name;
            colorLabel.innerText = selectedColor.toUpperCase();
        });
    });
    
    // Sizes Buttons Selection
    document.querySelectorAll(".size-selector-options .size-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".size-selector-options .size-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedSize = btn.dataset.size;
            sizeLabel.innerText = selectedSize;
        });
    });
    
    // Quantity counters
    document.getElementById("qty-minus-btn").addEventListener("click", () => {
        if (selectedQty > 1) {
            selectedQty--;
            qtyVal.innerText = selectedQty;
        }
    });
    
    document.getElementById("qty-plus-btn").addEventListener("click", () => {
        selectedQty++;
        qtyVal.innerText = selectedQty;
    });
    
    // Add to cart main trigger
    document.getElementById("add-to-bag-btn").addEventListener("click", () => {
        addItemToCart(product.id, selectedSize, selectedColor, selectedQty);
    });
    
    // Bundle add trigger
    document.getElementById("bundle-add-btn")?.addEventListener("click", () => {
        const crossProduct = PRODUCTS.find(p => p.id === "p8") || PRODUCTS[0];
        // Add current item
        addItemToCart(product.id, selectedSize, selectedColor, 1, true);
        // Add cross item
        addItemToCart(crossProduct.id, crossProduct.sizes[0], crossProduct.colors[0].name, 1, false);
        showToast("Atelier Bundle added to bag");
    });
    
    // Collapsible details accordions
    document.querySelectorAll(".accordion-trigger").forEach(trigger => {
        trigger.addEventListener("click", () => {
            const tab = trigger.parentElement;
            const content = tab.querySelector(".accordion-content");
            
            tab.classList.toggle("active");
            if (tab.classList.contains("active")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = "0";
            }
        });
    });

    // Review Form submission handler
    document.getElementById("write-review-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = e.target.querySelector("input").value;
        const rating = parseInt(e.target.querySelector("select").value);
        const text = e.target.querySelector("textarea").value;

        // Prepend mock review to UI
        const reviewsList = document.getElementById("reviews-list-viewport");
        const newReviewHTML = `
            <div style="border-bottom:1px solid var(--border-color); padding: 24px 0; animation: fadeIn 0.5s ease forwards;">
                <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                    <div>
                        <h5 style="font-weight:600; font-family:var(--font-sans); font-size:0.85rem;">${name} (Verified Owner)</h5>
                        <span style="color:var(--accent); font-size:0.75rem;">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</span>
                    </div>
                    <span style="font-size:0.75rem; color:var(--text-muted);">Today</span>
                </div>
                <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.7;">${text}</p>
            </div>
        `;
        reviewsList.insertAdjacentHTML('afterbegin', newReviewHTML);
        showToast("Review submitted for validation");
        e.target.reset();
    });
}

// --------------------------------------------------------------------------
// PAGE: D. Categories Directory View
// --------------------------------------------------------------------------
function renderCategories() {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="section-header">
                <h2>ATELIER STYLES</h2>
                <p>THE COLLECTIONS DIRECTORY</p>
            </div>
            
            <div style="display:flex; flex-direction:column; gap:40px;">
                <!-- Card 1 -->
                <div class="category-card" style="aspect-ratio: 21/9; height: 350px; width: 100%;">
                    <img class="category-img" src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80" alt="Men's collection" style="width:100%;">
                    <div class="category-overlay" style="align-items: flex-start; padding: 40px;">
                        <h3 style="font-size: 2.2rem; margin-bottom:8px;">MEN'S ARCHIVE</h3>
                        <p style="color:#ffffff; font-size:0.9rem; max-width:500px; margin-bottom:20px; text-transform:uppercase; letter-spacing:0.05em;">Structural silhouettes, heavy canvas outerwear, and minimalist loungewear tailored for men.</p>
                        <a href="#shop?category=men" class="btn" style="background:#fff; color:#000;">EXPLORE MEN</a>
                    </div>
                </div>

                <!-- Card 2 -->
                <div class="category-card" style="aspect-ratio: 21/9; height: 350px; width: 100%;">
                    <img class="category-img" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80" alt="Women's collection" style="width:100%;">
                    <div class="category-overlay" style="align-items: flex-start; padding: 40px;">
                        <h3 style="font-size: 2.2rem; margin-bottom:8px;">WOMEN'S ATELIER</h3>
                        <p style="color:#ffffff; font-size:0.9rem; max-width:500px; margin-bottom:20px; text-transform:uppercase; letter-spacing:0.05em;">Mulberry silk gowns, fine knit draping, and structured overcoats engineered for women.</p>
                        <a href="#shop?category=women" class="btn" style="background:#fff; color:#000;">EXPLORE WOMEN</a>
                    </div>
                </div>

                <!-- Card 3 -->
                <div class="category-card" style="aspect-ratio: 21/9; height: 350px; width: 100%;">
                    <img class="category-img" src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1400&q=80" alt="Accessories collection" style="width:100%;">
                    <div class="category-overlay" style="align-items: flex-start; padding: 40px;">
                        <h3 style="font-size: 2.2rem; margin-bottom:8px;">ESSENTIAL MODES</h3>
                        <p style="color:#ffffff; font-size:0.9rem; max-width:500px; margin-bottom:20px; text-transform:uppercase; letter-spacing:0.05em;">Italian suede Chelseas, bio-acetate shades, and premium calfskin hardware accessories.</p>
                        <a href="#shop?category=accessories" class="btn" style="background:#fff; color:#000;">EXPLORE ACCESSORIES</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// --------------------------------------------------------------------------
// PAGE: E. Full Shopping Cart Page View
// --------------------------------------------------------------------------
function renderCart() {
    if (state.cart.length === 0) {
        return `
            <div class="container section-padding" style="margin-top: 50px; text-align: center;">
                <div class="section-header">
                    <h2>YOUR SHOPPING BAG</h2>
                    <p>BAG CURRENTLY EMPTY</p>
                </div>
                <div style="margin: 40px 0;">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text-muted);"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </div>
                <a href="#shop" class="btn btn-primary">START DISCOVERING</a>
            </div>
        `;
    }
    
    let itemsHTML = "";
    let subtotal = 0;
    
    state.cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        itemsHTML += `
            <div class="cart-page-item">
                <img class="cart-page-item-img" src="${item.image}" alt="${item.name}">
                <div class="cart-page-item-info">
                    <div class="cart-page-item-details">
                        <div>
                            <h3 style="font-size:1.1rem; font-family:var(--font-sans); font-weight:400; text-transform:none; margin-bottom:8px;">${item.name}</h3>
                            <div style="font-size:0.8rem; color:var(--text-secondary); text-transform:uppercase;">
                                Size: ${item.size} <br>
                                Color: ${item.color}
                            </div>
                        </div>
                        <span class="cart-item-remove" data-index="${index}" style="width:fit-content;">REMOVE PIECE</span>
                    </div>
                    
                    <div class="cart-page-item-price-actions">
                        <div class="qty-control">
                            <button class="page-qty-minus" data-index="${index}">&minus;</button>
                            <span>${item.qty}</span>
                            <button class="page-qty-plus" data-index="${index}">&plus;</button>
                        </div>
                        <div class="cart-page-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    const shipping = subtotal >= 300 ? "FREE" : "$25.00";
    const total = subtotal >= 300 ? subtotal : subtotal + 25.00;
    
    // Bind listeners to page elements on render
    setTimeout(() => {
        document.querySelectorAll(".page-qty-minus").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (state.cart[idx].qty > 1) {
                    state.cart[idx].qty--;
                    saveState();
                    updateCartBadges();
                    renderCartDrawerItems();
                    viewport.innerHTML = renderCart();
                }
            });
        });
        
        document.querySelectorAll(".page-qty-plus").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                state.cart[idx].qty++;
                saveState();
                updateCartBadges();
                renderCartDrawerItems();
                viewport.innerHTML = renderCart();
            });
        });
        
        document.querySelectorAll(".cart-page-item .cart-item-remove").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                state.cart.splice(idx, 1);
                saveState();
                updateCartBadges();
                renderCartDrawerItems();
                showToast("Item removed from bag", "info");
                viewport.innerHTML = renderCart();
            });
        });
    }, 10);
    
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="section-header">
                <h2>YOUR SHOPPING BAG</h2>
                <p>CONFIRM CODES BEFORE CHECKOUT</p>
            </div>
            
            <div class="cart-page-grid">
                <!-- Cart Items Table -->
                <div class="cart-items-table">
                    ${itemsHTML}
                </div>
                
                <!-- Order summary pane -->
                <div class="cart-summary-card">
                    <h2>ORDER COMPOSITION</h2>
                    <div class="summary-row">
                        <span>SUBTOTAL</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>DELIVERY</span>
                        <span>${shipping}</span>
                    </div>
                    
                    <div class="promo-code-container">
                        <input type="text" id="cart-promo-input" placeholder="DISCOUNT / GIFT CODE" autocomplete="off">
                        <button id="cart-promo-btn">APPLY</button>
                    </div>
                    
                    <div class="summary-row total">
                        <span>ESTIMATED TOTAL</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    
                    <a href="#checkout" class="btn btn-primary btn-full" style="margin-top:20px;">PROCEED TO CHECKOUT</a>
                    <a href="#shop" class="btn btn-secondary btn-full" style="margin-top:10px;">CONTINUE SHOPPING</a>
                </div>
            </div>
        </div>
    `;
}

// --------------------------------------------------------------------------
// PAGE: F. Wishlist View
// --------------------------------------------------------------------------
function renderWishlist() {
    if (state.wishlist.length === 0) {
        return `
            <div class="container section-padding" style="margin-top: 50px; text-align: center;">
                <div class="section-header">
                    <h2>YOUR WISHLIST</h2>
                    <p>WISHLIST CURRENTLY EMPTY</p>
                </div>
                <div style="margin: 40px 0;">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text-muted);"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
                <a href="#shop" class="btn btn-primary">START SAVING ITEMS</a>
            </div>
        `;
    }
    
    const products = PRODUCTS.filter(p => state.wishlist.includes(p.id));
    const gridHTML = products.map(p => generateProductCardHTML(p)).join("");
    
    // Bind listeners after load
    setTimeout(() => {
        document.querySelectorAll(".btn-quickadd").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const pid = btn.dataset.id;
                const prod = PRODUCTS.find(p => p.id === pid);
                addItemToCart(prod.id, prod.sizes[0], prod.colors[0].name, 1);
            });
        });
        
        document.querySelectorAll(".product-wishlist-toggle").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleProductWishlist(btn.dataset.id);
                viewport.innerHTML = renderWishlist(); // force re-render on removal
            });
        });
    }, 10);

    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="section-header">
                <h2>YOUR WISHLIST</h2>
                <p>SAVED PIECES FOR EARLY ACCESS</p>
            </div>
            
            <div class="products-grid">
                ${gridHTML}
            </div>
        </div>
    `;
}

// --------------------------------------------------------------------------
// PAGE: G. Checkout Multi-step View
// --------------------------------------------------------------------------
function renderCheckout(step) {
    if (state.cart.length === 0 && step !== "4") {
        return `
            <div class="container section-padding" style="margin-top:50px; text-align:center;">
                <h2>BAG EMPTY</h2>
                <a href="#shop" class="btn btn-primary" style="margin-top:20px;">BACK TO SHOP</a>
            </div>
        `;
    }
    
    // Subtotals
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal >= 300 ? 0 : 25;
    const total = subtotal + shipping;
    
    // Mini cart overview on sidebar
    const itemsHTML = state.cart.map(item => `
        <div class="checkout-summary-item">
            <img class="checkout-summary-img" src="${item.image}" alt="${item.name}">
            <div class="checkout-summary-details">
                <h4 style="font-family:var(--font-sans); text-transform:none; font-weight:400; font-size:0.8rem; margin:0;">${item.name}</h4>
                <div style="font-size:0.7rem; color:var(--text-secondary); text-transform:uppercase;">Size: ${item.size} / Qty: ${item.qty}</div>
            </div>
            <div class="checkout-summary-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
    `).join("");

    let leftColHTML = "";
    
    if (step === "1") {
        leftColHTML = `
            <h2>DELIVERY DETAILS</h2>
            <form id="checkout-shipping-form" class="form-grid">
                <div class="form-group full-width">
                    <label>FULL NAME</label>
                    <input type="text" id="ship-fullname" value="${state.user ? state.user.name : ''}" required>
                </div>
                <div class="form-group">
                    <label>PHONE NUMBER</label>
                    <input type="tel" id="ship-phone" placeholder="+1 555 000 0000" required>
                </div>
                <div class="form-group">
                    <label>EMAIL (OPTIONAL)</label>
                    <input type="email" id="ship-email" value="${state.user ? state.user.email : ''}" placeholder="name@domain.com">
                </div>
                <div class="form-group full-width">
                    <label>FULL ADDRESS</label>
                    <input type="text" id="ship-address" placeholder="123 Luxury Ave, Apt 4" required>
                </div>
                <div class="form-group">
                    <label>CITY</label>
                    <input type="text" id="ship-city" required>
                </div>
                <div class="form-group">
                    <label>POSTAL CODE</label>
                    <input type="text" id="ship-zip" required>
                </div>
                <div class="form-group full-width">
                    <label>ORDER NOTES (OPTIONAL)</label>
                    <textarea id="ship-notes" rows="3" placeholder="Delivery instructions, landmark, preferred time..." style="border:1px solid var(--border-color); padding:14px 16px; background:var(--bg-primary); color:var(--text-primary); resize:none;"></textarea>
                </div>
                <div class="form-group full-width" style="margin-top:20px;">
                    <button type="submit" class="btn btn-primary btn-full">REVIEW ORDER</button>
                </div>
            </form>
        `;
    } else if (step === "2") {
        const d = JSON.parse(sessionStorage.getItem("aura_checkout_details") || "{}");
        leftColHTML = `
            <h2>REVIEW &amp; PLACE ORDER</h2>

            <div style="border:1px solid var(--border-color); border-radius:var(--radius-subtle); padding:20px; margin-bottom:24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <h4 style="font-size:0.85rem; margin:0;">DELIVER TO</h4>
                    <button type="button" id="edit-details-btn" style="background:none; border:none; text-decoration:underline; font-size:0.75rem; cursor:pointer; color:var(--text-muted);">EDIT</button>
                </div>
                <p style="font-size:0.9rem; font-weight:500;">${d.fullName || ''}</p>
                <p style="font-size:0.85rem; color:var(--text-secondary);">${d.phone || ''}${d.email ? ' · ' + d.email : ''}</p>
                <p style="font-size:0.85rem; color:var(--text-secondary);">${d.address || ''}, ${d.city || ''} ${d.postalCode || ''}</p>
                ${d.notes ? `<p style="font-size:0.8rem; color:var(--text-muted); margin-top:8px;">Note: ${d.notes}</p>` : ''}
            </div>

            <div style="border:1px solid var(--border-color); border-radius:var(--radius-subtle); padding:20px; margin-bottom:24px;">
                <h4 style="font-size:0.85rem; margin-bottom:10px;">PAYMENT METHOD</h4>
                <div style="display:flex; align-items:center; gap:12px; padding:12px; background:var(--bg-secondary); border-radius:var(--radius-subtle);">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M2 10h20"></path></svg>
                    <div>
                        <strong style="font-size:0.85rem;">CASH ON DELIVERY</strong>
                        <p style="font-size:0.75rem; color:var(--text-muted); margin:0;">Pay in cash when your order arrives. No card or online payment required.</p>
                    </div>
                </div>
            </div>

            <div style="display:flex; gap:10px;">
                <button type="button" class="btn btn-secondary" id="review-back-btn" style="width:30%;">BACK</button>
                <button type="button" class="btn btn-primary" id="place-order-btn" style="width:70%;">PLACE ORDER</button>
            </div>
        `;
    } else if (step === "3") {
        const lastOrder = JSON.parse(sessionStorage.getItem("aura_last_order") || "{}");
        leftColHTML = `
            <div class="success-screen">
                <div class="checkmark-circle">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h1>ORDER CONFIRMED</h1>
                <p>Thank you for choosing VINGHTWO. Your order has been placed successfully and will be paid for in cash upon delivery.</p>
                <div style="border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color); padding: 20px 0; width:100%; text-align:left; font-size:0.85rem; text-transform:uppercase;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                        <span>ORDER REFERENCE:</span>
                        <strong style="font-weight:600;">${lastOrder.id || '—'}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                        <span>TOTAL DUE (COD):</span>
                        <strong style="font-weight:600; color:var(--accent);">$${(lastOrder.total || 0).toFixed(2)}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span>DELIVERY ESTIMATE:</span>
                        <strong style="font-weight:600; color:var(--accent);">2-4 BUSINESS DAYS</strong>
                    </div>
                </div>
                <div style="display:flex; gap:10px; width:100%; margin-top:20px;">
                    <a href="#dashboard?panel=history" class="btn btn-secondary btn-full">VIEW ORDER STATUS</a>
                    <a href="#shop" class="btn btn-primary btn-full">CONTINUE SHOPPING</a>
                </div>
            </div>
        `;
    }

    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="checkout-wrapper">
                
                <!-- Left: Interactive Form Steps -->
                <div>
                    <!-- Breadcrumbs steps -->
                    <div class="checkout-steps">
                        <div class="checkout-step-item ${step === "1" ? 'active' : ''}">
                            <span class="step-num">1</span> DETAILS
                        </div>
                        <div class="checkout-step-item ${step === "2" ? 'active' : ''}">
                            <span class="step-num">2</span> REVIEW
                        </div>
                        <div class="checkout-step-item ${step === "3" ? 'active' : ''}">
                            <span class="step-num">3</span> CONFIRMATION
                        </div>
                    </div>
                    
                    <div id="checkout-left-pane">
                        ${leftColHTML}
                    </div>
                </div>
                
                <!-- Right: Order Overview (Hidden on Step 3) -->
                ${step !== "3" ? `
                    <div class="checkout-order-summary">
                        <h3 style="font-size: 1rem; border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:20px;">ORDER METRICS</h3>
                        <div class="checkout-summary-items">
                            ${itemsHTML}
                        </div>
                        <div style="border-top:1px solid var(--border-color); padding-top:15px;">
                            <div class="summary-row" style="font-size:0.85rem;">
                                <span>SUBTOTAL</span>
                                <span>$${subtotal.toFixed(2)}</span>
                            </div>
                            <div class="summary-row" style="font-size:0.85rem;">
                                <span>EXPRESS SHIPPING</span>
                                <span>${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div class="summary-row total">
                                <span>DUE AMOUNT</span>
                                <span>$${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
            </div>
        </div>
    `;
}

function initCheckoutScripts(step) {
    if (step === "1") {
        const form = document.getElementById("checkout-shipping-form");
        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const details = {
                    fullName: document.getElementById("ship-fullname").value.trim(),
                    phone: document.getElementById("ship-phone").value.trim(),
                    email: document.getElementById("ship-email").value.trim(),
                    address: document.getElementById("ship-address").value.trim(),
                    city: document.getElementById("ship-city").value.trim(),
                    postalCode: document.getElementById("ship-zip").value.trim(),
                    notes: document.getElementById("ship-notes").value.trim()
                };
                sessionStorage.setItem("aura_checkout_details", JSON.stringify(details));
                navigateTo("#checkout?step=2");
            });
        }
    } else if (step === "2") {
        document.getElementById("review-back-btn").addEventListener("click", () => {
            navigateTo("#checkout?step=1");
        });
        document.getElementById("edit-details-btn").addEventListener("click", () => {
            navigateTo("#checkout?step=1");
        });

        const placeBtn = document.getElementById("place-order-btn");
        placeBtn.addEventListener("click", async () => {
            const details = JSON.parse(sessionStorage.getItem("aura_checkout_details") || "{}");
            if (!details.fullName || !details.phone || !details.address || !details.city || !details.postalCode) {
                showToast("Missing delivery details — please go back and complete the form.");
                navigateTo("#checkout?step=1");
                return;
            }

            placeBtn.disabled = true;
            placeBtn.textContent = "PLACING ORDER...";

            const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
            const shipping = subtotal >= 300 ? 0 : 25;
            const total = subtotal + shipping;
            let orderNumber;

            try {
                if (typeof SUPABASE_CONFIGURED !== "undefined" && SUPABASE_CONFIGURED) {
                    // Persist to Postgres: creates the order + line items, decrements
                    // stock per item, and triggers the admin "new order" notification.
                    const order = await dbPlaceOrder({
                        customer: details,
                        cartItems: state.cart,
                        subtotal,
                        shippingFee: shipping,
                        total,
                        customerId: state.supabaseUserId
                    });
                    orderNumber = order.order_number;
                } else {
                    // Offline/demo fallback — no backend configured.
                    orderNumber = "ORD-" + (Math.floor(Math.random() * 90000) + 10000) + "A";
                }
            } catch (err) {
                console.error(err);
                showToast("Could not place order: " + (err.message || "please try again."));
                placeBtn.disabled = false;
                placeBtn.textContent = "PLACE ORDER";
                return;
            }

            // Reflect the order in the local order-history view (used for the
            // dashboard's Order Tracker panel and as an offline fallback).
            state.orders.unshift({
                id: orderNumber,
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                status: "Pending",
                total: total,
                items: [...state.cart]
            });

            sessionStorage.setItem("aura_last_order", JSON.stringify({ id: orderNumber, total }));
            sessionStorage.removeItem("aura_checkout_details");

            state.cart = [];
            saveState();
            updateCartBadges();
            renderCartDrawerItems();

            navigateTo("#checkout?step=3");
        });
    }
}

// --------------------------------------------------------------------------
// PAGE: H. Login & Register View
// --------------------------------------------------------------------------
function renderLogin() {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="auth-split-layout">
                <!-- Left fashion visual -->
                <div class="auth-visual-side">
                    <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&h=900&q=80" alt="Studio fashion photo" loading="lazy">
                    <div class="auth-visual-overlay">
                        <h2>VINGHTWO LETTER ACCESS</h2>
                        <p style="font-size:0.85rem; max-width:300px; text-transform:uppercase; letter-spacing:0.05em; color:#ddd;">Log in to view secure order history and manage early release priority collections.</p>
                    </div>
                </div>
                
                <!-- Right forms -->
                <div class="auth-form-side">
                    <div class="auth-form-container">
                        <h2>SIGN IN</h2>
                        <p>ACCESS YOUR ATELIER ACCOUNT</p>
                        
                        <form id="auth-login-form" style="display:flex; flex-direction:column; gap:20px;">
                            <div class="form-group">
                                <label>EMAIL ADDRESS</label>
                                <input type="email" id="login-email" placeholder="name@domain.com" required>
                            </div>
                            <div class="form-group">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                    <label>PASSWORD</label>
                                    <a href="#" style="font-size:0.75rem; text-decoration:underline; color:var(--text-muted);">FORGOT?</a>
                                </div>
                                <input type="password" id="login-pwd" required>
                            </div>
                            <button type="submit" class="btn btn-primary btn-full" style="margin-top:15px;">ENTER STUDIO</button>
                        </form>
                        
                        <div style="text-align:center; margin-top:30px; font-size:0.85rem;">
                            <span>NEW TO THE ATELIER?</span>
                            <a href="#register" style="text-decoration:underline; font-weight:500;">CREATE ACCOUNT</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderRegister() {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="auth-split-layout">
                <!-- Left fashion visual -->
                <div class="auth-visual-side">
                    <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&h=900&q=80" alt="Studio fashion photo" loading="lazy">
                    <div class="auth-visual-overlay">
                        <h2>THE INNER CIRCLE</h2>
                        <p style="font-size:0.85rem; max-width:300px; text-transform:uppercase; letter-spacing:0.05em; color:#ddd;">Join today for early catalog launches, circular textile benefits, and faster secure checkouts.</p>
                    </div>
                </div>
                
                <!-- Right Form -->
                <div class="auth-form-side">
                    <div class="auth-form-container">
                        <h2>CREATE ACCOUNT</h2>
                        <p>JOIN THE AURA MEMBERS CLUB</p>
                        
                        <form id="auth-register-form" style="display:flex; flex-direction:column; gap:20px;">
                            <div class="form-group">
                                <label>FULL NAME</label>
                                <input type="text" id="reg-name" required>
                            </div>
                            <div class="form-group">
                                <label>EMAIL ADDRESS</label>
                                <input type="email" id="reg-email" placeholder="name@domain.com" required>
                            </div>
                            <div class="form-group">
                                <label>PASSWORD</label>
                                <input type="password" id="reg-pwd" required>
                            </div>
                            <label style="display:flex; align-items:center; gap:10px; font-size:0.75rem; color:var(--text-muted); cursor:pointer;">
                                <input type="checkbox" required style="accent-color:var(--text-primary);">
                                I AGREE TO THE TERMS AND PRIVACY POLICY
                            </label>
                            <button type="submit" class="btn btn-primary btn-full" style="margin-top:15px;">REGISTER ACCOUNT</button>
                        </form>
                        
                        <div style="text-align:center; margin-top:30px; font-size:0.85rem;">
                            <span>ALREADY REGISTERED?</span>
                            <a href="#login" style="text-decoration:underline; font-weight:500;">SIGN IN HERE</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Bind authentication triggers
document.addEventListener("submit", async (e) => {
    if (e.target.id === "auth-login-form") {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const pwd = document.getElementById("login-pwd").value;

        if (typeof SUPABASE_CONFIGURED !== "undefined" && SUPABASE_CONFIGURED) {
            try {
                const { user } = await dbSignIn(email, pwd);
                state.user = { name: (user.user_metadata && user.user_metadata.full_name) || email.split('@')[0].toUpperCase(), email };
                state.supabaseUserId = user.id;
                localStorage.setItem("aura_supabase_uid", user.id);
                saveState();
                await syncOrdersFromSupabase();
                showToast(`Welcome back, ${state.user.name}`);
                navigateTo("#dashboard");
            } catch (err) {
                showToast(err.message || "Sign in failed");
            }
            return;
        }

        const namePart = email.split("@")[0].toUpperCase();
        state.user = { name: namePart, email: email };
        saveState();
        showToast(`Welcome back, ${namePart}`);
        navigateTo("#dashboard");
    } else if (e.target.id === "auth-register-form") {
        e.preventDefault();
        const email = document.getElementById("reg-email").value;
        const name = document.getElementById("reg-name").value;
        const pwd = document.getElementById("reg-pwd").value;

        if (typeof SUPABASE_CONFIGURED !== "undefined" && SUPABASE_CONFIGURED) {
            try {
                const { user } = await dbSignUp(email, pwd, name);
                state.user = { name, email };
                if (user) {
                    state.supabaseUserId = user.id;
                    localStorage.setItem("aura_supabase_uid", user.id);
                }
                saveState();
                showToast("Atelier Account Created");
                navigateTo("#dashboard");
            } catch (err) {
                showToast(err.message || "Registration failed");
            }
            return;
        }

        state.user = { name: name, email: email };
        saveState();
        showToast("Atelier Account Created");
        navigateTo("#dashboard");
    }
});

// --------------------------------------------------------------------------
// PAGE: I. User Dashboard & Order History View
// --------------------------------------------------------------------------
function renderDashboard(panel) {
    if (!state.user) return "";
    
    // Setup Order history list
    let ordersListHTML = "";
    if (state.orders.length === 0) {
        ordersListHTML = `<div style="text-align:center; padding: 40px; color:var(--text-muted);">NO PREVIOUS TRANSACTIONS DETECTED</div>`;
    } else {
        ordersListHTML = state.orders.map(order => {
            // Status codes
            const s = order.status;
            
            // Render timeline statuses classes
            const step1 = "completed"; // Ordered is always done
            const step2 = ["Confirmed", "Preparing", "Shipped", "Delivered"].includes(s) ? "completed" : "";
            const step3 = ["Shipped", "Delivered"].includes(s) ? "completed" : "";
            const step4 = (s === "Delivered") ? "completed" : "";
            
            // Items compact overview
            const itemsBrief = order.items.map(item => `
                <div style="display:flex; align-items:center; gap:15px; font-size:0.85rem; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
                    <img src="${item.image}" alt="${item.name}" style="width:40px; height:50px; object-fit:cover; border-radius:var(--radius-subtle);">
                    <div>
                        <strong>${item.name}</strong>
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Size: ${item.size} / Color: ${item.color} / Qty: ${item.qty}</div>
                    </div>
                    <div style="margin-left:auto; font-weight:500;">$${(item.price * item.qty).toFixed(2)}</div>
                </div>
            `).join("");

            return `
                <div class="order-history-card">
                    <div class="order-card-header">
                        <div class="order-header-info">
                            <div>
                                <span>DATE PLACED</span>
                                <strong>${order.date.toUpperCase()}</strong>
                            </div>
                            <div>
                                <span>TOTAL AMOUNT</span>
                                <strong>$${order.total.toFixed(2)}</strong>
                            </div>
                            <div>
                                <span>ORDER REFERENCE</span>
                                <strong>${order.id}</strong>
                            </div>
                        </div>
                        <div>
                            <span>STATUS: <strong style="color:var(--accent); font-weight:600;">${order.status.toUpperCase()}</strong></span>
                        </div>
                    </div>
                    
                    <div class="order-card-body">
                        <div class="order-items-compact">
                            ${itemsBrief}
                        </div>
                        
                        <!-- Timeline progress tracker -->
                        <div class="tracker-timeline">
                            <div class="tracker-step ${step1}">
                                <div class="tracker-dot">✓</div>
                                <span class="tracker-label">ORDERED</span>
                            </div>
                            <div class="tracker-step ${step2} ${['Confirmed','Preparing'].includes(s) ? 'current' : ''}">
                                <div class="tracker-dot">⚙</div>
                                <span class="tracker-label">PROCESSING</span>
                            </div>
                            <div class="tracker-step ${step3} ${s === 'Shipped' ? 'current' : ''}">
                                <div class="tracker-dot">✈</div>
                                <span class="tracker-label">SHIPPED</span>
                            </div>
                            <div class="tracker-step ${step4} ${s === 'Delivered' ? 'current' : ''}">
                                <div class="tracker-dot">⌂</div>
                                <span class="tracker-label">DELIVERED</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    let panelHTML = "";
    if (panel === "overview") {
        panelHTML = `
            <h2>WELCOME BACK, ${state.user.name.toUpperCase()}</h2>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:40px;">ATELIER CLIENT ACCOUNT DASHBOARD</p>
            
            <div class="dashboard-card-grid">
                <div class="dashboard-stat-card">
                    <h4>ACTIVE REQUESTS</h4>
                    <p>${state.orders.filter(o => o.status !== 'Delivered').length}</p>
                </div>
                <div class="dashboard-stat-card">
                    <h4>COMPLETED CODES</h4>
                    <p>${state.orders.filter(o => o.status === 'Delivered').length}</p>
                </div>
                <div class="dashboard-stat-card">
                    <h4>SAVED PRODUCTS</h4>
                    <p>${state.wishlist.length}</p>
                </div>
            </div>
            
            <h3 style="font-size: 1rem; border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:20px;">ACCOUNT LOG</h3>
            <div style="font-size:0.85rem; color:var(--text-secondary);">
                <p>Email Registered: <strong>${state.user.email}</strong></p>
                <p style="margin-top:10px;">Membership Rank: <strong style="color:var(--accent);">AURA ELITE (LEVEL 1)</strong></p>
            </div>
        `;
    } else if (panel === "history") {
        panelHTML = `
            <h2>TRANSACTION HISTORY</h2>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:40px;">SECURE SHIPPED TRACKER CODES</p>
            <div class="order-history-list">
                ${ordersListHTML}
            </div>
        `;
    } else if (panel === "settings") {
        panelHTML = `
            <h2>ACCOUNT SETTINGS</h2>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:40px;">EDIT ATELIER USER PROFILES</p>
            
            <form id="dashboard-settings-form" class="form-grid" style="max-width: 600px;">
                <div class="form-group full-width">
                    <label>FULL NAME</label>
                    <input type="text" id="setting-name" value="${state.user.name}" required>
                </div>
                <div class="form-group full-width">
                    <label>EMAIL ADDRESS</label>
                    <input type="email" id="setting-email" value="${state.user.email}" required>
                </div>
                <div class="form-group">
                    <label>NEW PASSWORD</label>
                    <input type="password" id="setting-newpwd" placeholder="••••••••">
                </div>
                <div class="form-group">
                    <label>CONFIRM PASSWORD</label>
                    <input type="password" id="setting-confpwd" placeholder="••••••••">
                </div>
                <div class="form-group full-width" style="margin-top:20px;">
                    <button type="submit" class="btn btn-primary">SAVE LOG DETAILS</button>
                </div>
            </form>
        `;
    }

    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="dashboard-grid">
                
                <!-- Left Sidebar navigation -->
                <aside class="dashboard-nav">
                    <a href="#dashboard?panel=overview" class="dashboard-nav-item ${panel === 'overview' ? 'active' : ''}">OVERVIEW</a>
                    <a href="#dashboard?panel=history" class="dashboard-nav-item ${panel === 'history' ? 'active' : ''}">ORDER TRACKER</a>
                    <a href="#dashboard?panel=settings" class="dashboard-nav-item ${panel === 'settings' ? 'active' : ''}">SETTINGS</a>
                    <hr style="border:none; border-top:1px solid var(--border-color); margin:10px 0;">
                    <button id="dashboard-logout-btn" class="dashboard-nav-item" style="color:var(--text-muted); cursor:pointer;">SIGN OUT</button>
                </aside>
                
                <!-- Right dynamic panel -->
                <div class="dashboard-panel active">
                    ${panelHTML}
                </div>
                
            </div>
        </div>
    `;
}

function initDashboardScripts(panel) {
    // Logout trigger
    const logoutBtn = document.getElementById("dashboard-logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            if (typeof SUPABASE_CONFIGURED !== "undefined" && SUPABASE_CONFIGURED) {
                await dbSignOut();
            }
            state.user = null;
            state.supabaseUserId = null;
            localStorage.removeItem("aura_supabase_uid");
            saveState();
            showToast("Logged out successfully", "info");
            navigateTo("#home");
        });
    }

    // Settings save form trigger
    if (panel === "settings") {
        const form = document.getElementById("dashboard-settings-form");
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("setting-name").value;
            const email = document.getElementById("setting-email").value;
            
            state.user.name = name;
            state.user.email = email;
            saveState();
            showToast("Profile settings saved");
            navigateTo("#dashboard?panel=overview");
        });
    }
}

// --------------------------------------------------------------------------
// PAGE: J. Contact View
// --------------------------------------------------------------------------
function renderContact() {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="section-header">
                <h2>CONTACT JOURNAL</h2>
                <p>SUPPORT & SHOWROOM CHANNELS</p>
            </div>
            
            <div class="contact-grid">
                <!-- Info Column -->
                <div class="contact-info-column">
                    <div class="contact-item">
                        <h3>ATELIER SHOWROOMS</h3>
                        <p>AURA STUDIO FLAGSHIP &mdash;</p>
                        <p style="color:var(--text-secondary);">404 Mercer Street, Soho <br>New York, NY 10012</p>
                    </div>
                    
                    <div class="contact-item">
                        <h3>SUPPORT CORRESPONDENCE</h3>
                        <p>General Inquiries: <a href="mailto:atelier@aurastudio.com" style="text-decoration:underline;">atelier@aurastudio.com</a></p>
                        <p>Press & Editorial: <a href="mailto:press@aurastudio.com" style="text-decoration:underline;">press@aurastudio.com</a></p>
                        <p>Customer Experience: +1 800 882 1009</p>
                    </div>
                    
                    <div class="contact-item">
                        <h3>FAQ SUMMARY</h3>
                        <p style="font-weight:500;">When do drops ship?</p>
                        <p style="color:var(--text-secondary); font-size:0.85rem; margin-bottom:10px;">Archival collection orders launch every second Friday of the month. Shipping times range between 2 to 4 business days.</p>
                        <p style="font-weight:500;">Is sizing oversized?</p>
                        <p style="color:var(--text-secondary); font-size:0.85rem;">Standard collections feature exaggerated shoulders and cropped hemlines. Please order a size down for standard tailored fittings.</p>
                    </div>
                </div>
                
                <!-- Form Column -->
                <div class="contact-form-column">
                    <h3 style="font-size: 1rem; border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:30px;">SEND A SECURE INQUIRY</h3>
                    
                    <form id="contact-form-payload" style="display:flex; flex-direction:column; gap:20px;">
                        <div class="form-group">
                            <label>FULL NAME</label>
                            <input type="text" id="contact-name" required>
                        </div>
                        <div class="form-group">
                            <label>EMAIL ADDRESS</label>
                            <input type="email" id="contact-email" placeholder="name@domain.com" required>
                        </div>
                        <div class="form-group">
                            <label>ORDER REFERENCE (OPTIONAL)</label>
                            <input type="text" id="contact-ref" placeholder="ORD-XXXXX">
                        </div>
                        <div class="form-group">
                            <label>MESSAGE ENVELOPE</label>
                            <textarea id="contact-msg" rows="5" placeholder="DETAILS OF YOUR INQUIRY..." style="border:1px solid var(--border-color); padding:14px 16px; background:var(--bg-primary); color:var(--text-primary); resize:none;" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">SEND CORRESPONDENCE</button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function initContactForm() {
    const form = document.getElementById("contact-form-payload");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Inquiry sent. Check email for receipt confirmation.");
        form.reset();
    });
}

// --------------------------------------------------------------------------
// PAGE: K. About View
// --------------------------------------------------------------------------
function renderAbout() {
    return `
        <div class="container section-padding" style="margin-top: 50px;">
            <div class="about-hero-grid">
                <div class="about-hero-text">
                    <span style="color:var(--accent); font-weight:500; font-size:0.85rem; letter-spacing:0.15em; display:block; margin-bottom:10px;">MANIFESTO STORY</span>
                    <h1>VINGHTWO / STUDIO</h1>
                    <p style="font-size: 1.1rem; line-height:1.7; font-weight:300;">AURA represents confidence, creativity, elegance, and premium craftsmanship. Woven into every structural fiber of our collections is an intent to build timeless, original couture worth passing on.</p>
                </div>
                <div>
                    <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80" alt="About studio tailoring" style="width:100%; border-radius:var(--radius-subtle);" loading="lazy">
                </div>
            </div>
            
            <div class="about-details-section">
                <div class="about-detail-card">
                    <h3>01 / ORGANIC TEXTILES</h3>
                    <p>We work exclusively with heavy-weight loops, GOTS certified organic loopbacks, and virgin Italian yarn composites. The hand-feel is heavier, the drape holds shape, and zero toxic chemical bleaches are used in production.</p>
                </div>
                <div class="about-detail-card">
                    <h3>02 / ZERO ACCIDENT FIT</h3>
                    <p>Silhouettes undergo three separate atelier rounds of fittings before launch. Patterns focus on drop shoulders, relaxed waistlines, and refined cropped hems that pair with luxury street footwear.</p>
                </div>
                <div class="about-detail-card">
                    <h3>03 / CIRCULAR ATELIER</h3>
                    <p>We guarantee recycle-trade values for worn garments. Clients can return worn AURA items at any showroom and secure 20% trade credits toward next generation drops, reducing total fashion landfill impact.</p>
                </div>
            </div>
        </div>
    `;
}


// ==========================================================================
// 6. Global Setup & Local Storage Initialization on Window Load
// ==========================================================================

// Global footer newsletter form submission
document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value;
    showToast(`Subscribed successfully: ${email.toUpperCase()}`);
    document.getElementById("newsletter-form").reset();
});

// Watch URL Hash movements
window.addEventListener("hashchange", handleRouting);

// Load App Initial state
window.addEventListener("DOMContentLoaded", async () => {
    // Pull the live catalog from Supabase (falls back silently to the
    // built-in demo catalog if Supabase isn't configured or unreachable).
    await syncProductsFromSupabase();

    // If a Supabase session already exists (e.g. page refresh), restore order history.
    if (typeof SUPABASE_CONFIGURED !== "undefined" && SUPABASE_CONFIGURED && state.supabaseUserId) {
        await syncOrdersFromSupabase();
    }

    // Hide loading screen smoothly
    setTimeout(() => {
        loader.classList.add("fade-out");
        
        // Setup initial badge counts
        updateCartBadges();
        updateWishlistBadge();
        
        // Route path triggers
        handleRouting();
    }, 800);
});
