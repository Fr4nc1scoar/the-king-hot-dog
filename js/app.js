let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const tabBtns = document.querySelectorAll('.tab-btn');
const floatingCart = document.getElementById('floating-cart');
const cartBadge = document.getElementById('cart-badge');
const cartTotalPreview = document.getElementById('cart-total-preview');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmptyMsg = document.getElementById('cart-empty-msg');
const cartSummary = document.getElementById('cart-summary');
const cartTotalEl = document.getElementById('cart-total');
const toast = document.getElementById('toast');

// Form Elements
const deliveryTokens = document.querySelectorAll('input[name="delivery_type"]');
const addressGroup = document.getElementById('address_group');
const btnCheckout = document.getElementById('btn-checkout');

// Initialize App
function init() {
    renderProducts('hotdog');
    
    // Tab Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.category);
        });
    });

    // Cart Listeners
    floatingCart.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', (e) => {
        if(e.target === cartOverlay) closeCart();
    });

    // Delivery/Pickup Toggle
    deliveryTokens.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if(e.target.value === 'pickup') {
                addressGroup.style.display = 'none';
            } else {
                addressGroup.style.display = 'flex';
            }
        });
    });

    // Checkout
    btnCheckout.addEventListener('click', handleCheckout);
}

// Render Products
function renderProducts(category) {
    productsGrid.innerHTML = '';
    const filtered = products.filter(p => p.category === category);
    
    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="text-align:center; color: #888; grid-column: 1/-1;">No hay productos en esta categoría aún.</p>';
        return;
    }
    
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-desc">${p.description || ''}</p>
                <div class="product-bottom">
                    <span class="product-price">$${p.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart('${p.id}')">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Cart Methods
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if(!product) return;

    const existing = cart.find(item => item.id === id);
    if(existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if(item) {
        item.qty += delta;
        if(item.qty <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Total calculation
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Floating Button Update
    if(totalQty > 0) {
        floatingCart.classList.add('visible');
        cartBadge.textContent = totalQty;
        cartTotalPreview.textContent = `$${totalPrice.toFixed(2)}`;
    } else {
        floatingCart.classList.remove('visible');
        closeCart();
    }

    // Modal Update
    renderCartItems();
    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

    if(cart.length === 0) {
        cartEmptyMsg.style.display = 'block';
        cartSummary.style.display = 'none';
        cartItemsContainer.innerHTML = '';
    } else {
        cartEmptyMsg.style.display = 'none';
        cartSummary.style.display = 'block';
    }
}

function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                <span class="qty-val">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });
}

// UI Helpers
function openCart() {
    cartOverlay.classList.add('active');
}

function closeCart() {
    cartOverlay.classList.remove('active');
}

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Checkout WhatsApp Generation
function handleCheckout() {
    const deliveryType = document.querySelector('input[name="delivery_type"]:checked').value;
    const name = document.getElementById('customer_name').value.trim();
    const address = document.getElementById('customer_address').value.trim();
    const payment = document.getElementById('payment_method').value;

    if(!name) return alert('Por favor, ingresa tu nombre.');
    if(deliveryType === 'delivery' && !address) return alert('Por favor, ingresa tu dirección de entrega.');
    if(!payment) return alert('Por favor, selecciona un método de pago.');

    let message = `*👑 NUEVO PEDIDO - THE KING HOT DOG 👑*\n\n`;
    message += `*Cliente:* ${name}\n`;
    message += `*Tipo:* ${deliveryType === 'delivery' ? '🛵 Delivery' : '🚶‍♂️ Pick Up'}\n`;
    if(deliveryType === 'delivery') message += `*Dirección:* ${address}\n`;
    message += `*Pago:* ${payment}\n\n`;
    
    message += `*Detalle de la orden:*\n`;
    cart.forEach(item => {
        message += `▫️ ${item.qty}x ${item.name} - $${(item.price * item.qty).toFixed(2)}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    message += `\n*TOTAL:* $${total.toFixed(2)}`;

    const phone = '584220010473'; // Numero facilitado por el usuario
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encoded}`;

    window.open(whatsappUrl, '_blank');
}

// Start
init();
