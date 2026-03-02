/* =============================================
   ÉLAN NOIR — Ultra-Luxury Website JavaScript
   ============================================= */

// ===== PRODUCT DATA =====
const products = [
  {
    id: 1,
    name: 'Solenne Noir',
    category: 'Luxury Perfume — Men',
    tagline: 'Powerful. Mysterious. Confident.',
    desc: 'A commanding fragrance that exudes raw power and quiet confidence. Solenne Noir opens with crisp bergamot and soothing lavender, deepening into a heart of rich oud and warm amber that lingers for hours.',
    notes: { top: 'Bergamot, Lavender', heart: 'Oud', base: 'Amber, Musk' },
    sizes: [{ size: '50ml', price: 4999 }, { size: '100ml', price: 8499 }],
    image: 'images/solenne.png',
    limited: false
  },
  {
    id: 2,
    name: 'Fleur D\'Or',
    category: 'Luxury Perfume — Women',
    tagline: 'Romantic. Soft. Feminine.',
    desc: 'A delicate dance of pear blossom and Turkish rose, wrapped in the warmth of jasmine and vanilla. Fleur D\'Or is the scent of a love letter written in gold ink.',
    notes: { top: 'Pear', heart: 'Rose, Jasmine', base: 'Vanilla, Musk' },
    sizes: [{ size: '50ml', price: 4799 }, { size: '100ml', price: 8299 }],
    image: 'images/fleur.png',
    limited: false
  },
  {
    id: 3,
    name: 'Élixir 27',
    category: 'Luxury Perfume — Unisex',
    tagline: 'Artistic. Bold. Magnetic.',
    desc: 'Born from 27 iterations of creative obsession. Élixir 27 is an avant-garde composition that blurs the line between art and perfumery, with saffron igniting a trail of amber and sandalwood.',
    notes: { top: 'Saffron', heart: 'Amberwood', base: 'Sandalwood, Cedar' },
    sizes: [{ size: '50ml', price: 5499 }, { size: '100ml', price: 9499 }],
    image: 'images/elixir.png',
    limited: false
  },
  {
    id: 4,
    name: 'Nuit Royale',
    category: 'Limited Edition',
    tagline: 'Dark. Royal. Intense.',
    desc: 'Only 500 bottles crafted worldwide. Nuit Royale is an ode to midnight royalty — a fragrance that commands presence with pink pepper, Turkish rose, and supple leather.',
    notes: { top: 'Pink Pepper', heart: 'Turkish Rose', base: 'Leather, Amber' },
    sizes: [{ size: '100ml', price: 12999 }],
    image: 'images/solenne.png',
    limited: true,
    limitedText: 'Only 500 bottles worldwide.'
  },
  {
    id: 5,
    name: 'Velvet Obsession',
    category: 'Luxury Perfume — Unisex',
    tagline: 'Sensual. Hypnotic. Unforgettable.',
    desc: 'A sensual evening fragrance that wraps you in velvet warmth. Dark plum and black orchid melt into a base of tonka bean and benzoin — pure obsession in a bottle.',
    notes: { top: 'Black Plum', heart: 'Black Orchid', base: 'Tonka Bean, Benzoin' },
    sizes: [{ size: '100ml', price: 6499 }],
    image: 'images/elixir.png',
    limited: false
  },
  {
    id: 6,
    name: 'Lumière Blanche',
    category: 'Luxury Perfume — Unisex',
    tagline: 'Fresh. Radiant. Luminous.',
    desc: 'The fragrance of sunlit mornings and clean linen. Lumière Blanche is a sophisticated day-wear perfume — bergamot and white tea layered over soft musk and iris.',
    notes: { top: 'Bergamot, White Tea', heart: 'Iris', base: 'White Musk, Cashmeran' },
    sizes: [{ size: '100ml', price: 5999 }],
    image: 'images/fleur.png',
    limited: false
  },
  {
    id: 7,
    name: 'Golden Whisper',
    category: 'Premium Body Mist',
    tagline: 'Subtle. Warm. Enchanting.',
    desc: 'A body mist that speaks in hushed golden tones — light yet lasting, with notes of honeyed amber, white peach, and powdery musk.',
    notes: { top: 'White Peach', heart: 'Honey Amber', base: 'Powdery Musk' },
    sizes: [{ size: '150ml', price: 2199 }],
    image: 'images/elixir.png',
    limited: false
  },
  {
    id: 8,
    name: 'Midnight Bloom',
    category: 'Premium Body Mist',
    tagline: 'Mysterious. Floral. Seductive.',
    desc: 'When flowers bloom under moonlight, they release their most intoxicating secrets. Night-blooming jasmine, tuberose, and dark vanilla create a mist of midnight magic.',
    notes: { top: 'Night Jasmine', heart: 'Tuberose', base: 'Dark Vanilla' },
    sizes: [{ size: '150ml', price: 2399 }],
    image: 'images/solenne.png',
    limited: false
  },
  {
    id: 9,
    name: 'Ivory Seduction',
    category: 'Premium Body Mist',
    tagline: 'Clean. Elegant. Irresistible.',
    desc: 'Pure sophistication in mist form. Ivory Seduction layers white lily of the valley with dewy freesia and a whisper of cashmeran — clean seduction at its finest.',
    notes: { top: 'Lily of the Valley', heart: 'Freesia', base: 'Cashmeran' },
    sizes: [{ size: '150ml', price: 2299 }],
    image: 'images/fleur.png',
    limited: false
  },
  {
    id: 10,
    name: 'Rose Mirage',
    category: 'Premium Body Mist',
    tagline: 'Dreamy. Rosy. Ethereal.',
    desc: 'A rose garden seen through morning mist — Bulgarian rose, peony, and suede create a fragrance that hovers between dream and reality.',
    notes: { top: 'Bulgarian Rose', heart: 'Peony', base: 'Suede, Musk' },
    sizes: [{ size: '150ml', price: 2499 }],
    image: 'images/collection.png',
    limited: false
  },
  {
    id: 11,
    name: 'Amber Veil',
    category: 'Premium Body Mist',
    tagline: 'Warm. Rich. Comforting.',
    desc: 'Wrap yourself in a veil of liquid amber. This rich body mist combines golden amber with spiced cardamom and creamy sandalwood for absolute warmth.',
    notes: { top: 'Cardamom', heart: 'Golden Amber', base: 'Sandalwood, Vanilla' },
    sizes: [{ size: '150ml', price: 2599 }],
    image: 'images/elixir.png',
    limited: false
  },
  {
    id: 12,
    name: 'Noir Essence Mist',
    category: 'Premium Body Mist',
    tagline: 'Dark. Bold. Addictive.',
    desc: 'The darkest expression of our mist collection. Black pepper and smoky vetiver meet dark patchouli in a body mist that defies convention.',
    notes: { top: 'Black Pepper', heart: 'Smoky Vetiver', base: 'Dark Patchouli' },
    sizes: [{ size: '150ml', price: 2799 }],
    image: 'images/solenne.png',
    limited: false
  }
];

// ===== CART STATE =====
let cart = [];
let wishlist = new Set();

// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('pageLoader').classList.add('hidden');
  }, 2000);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('active');
  document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});
// Close on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('collectionGrid');
  grid.innerHTML = products.map(p => `
    <div class="product-card" data-id="${p.id}">
      ${p.limited ? '<div class="limited-badge">Limited Edition</div>' : ''}
      <button class="wishlist-btn ${wishlist.has(p.id) ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})">
        <i class="${wishlist.has(p.id) ? 'fas' : 'far'} fa-heart"></i>
      </button>
      <div class="product-card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-card-body">
        <span class="product-card-category">${p.category}</span>
        <h3 class="product-card-name">${p.name}</h3>
        <p class="product-card-desc">${p.tagline}</p>
        <p class="product-card-price">
          <span class="from">From</span>₹${p.sizes[0].price.toLocaleString('en-IN')}
        </p>
        <button class="btn-outline" onclick="openProductPage(${p.id})">View Details</button>
      </div>
    </div>
  `).join('');
}
renderProducts();

// ===== WISHLIST =====
function toggleWishlist(id) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
  } else {
    wishlist.add(id);
  }
  renderProducts();
  // Re-trigger reveal for cards
  setTimeout(setupScrollReveal, 100);
}

// ===== PRODUCT PAGE =====
let currentProduct = null;
let currentSizeIndex = 0;
let engravingSelected = false;

function openProductPage(id) {
  currentProduct = products.find(p => p.id === id);
  if (!currentProduct) return;
  currentSizeIndex = 0;
  engravingSelected = false;
  document.getElementById('ppEngrave').checked = false;

  const pp = document.getElementById('productPage');
  document.getElementById('ppBottle').src = currentProduct.image;
  document.getElementById('ppBottle').alt = currentProduct.name;
  document.getElementById('ppCategory').textContent = currentProduct.category;
  document.getElementById('ppName').textContent = currentProduct.name;
  document.getElementById('ppTagline').textContent = currentProduct.tagline;
  document.getElementById('ppDesc').textContent = currentProduct.desc;
  document.getElementById('ppTop').textContent = currentProduct.notes.top;
  document.getElementById('ppHeart').textContent = currentProduct.notes.heart;
  document.getElementById('ppBase').textContent = currentProduct.notes.base;

  // Sizes
  const sizesDiv = document.getElementById('ppSizes');
  sizesDiv.innerHTML = currentProduct.sizes.map((s, i) => `
    <button class="pp-size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize(${i})">${s.size}</button>
  `).join('');
  updatePPPrice();

  // Actions
  document.getElementById('ppAddCart').onclick = () => {
    const s = currentProduct.sizes[currentSizeIndex];
    const totalPrice = s.price + (engravingSelected ? 499 : 0);
    addToCart(currentProduct.name, `₹${totalPrice.toLocaleString('en-IN')}`, currentProduct.image, s.size);
  };
  document.getElementById('ppBuyNow').onclick = () => {
    const s = currentProduct.sizes[currentSizeIndex];
    const totalPrice = s.price + (engravingSelected ? 499 : 0);
    addToCart(currentProduct.name, `₹${totalPrice.toLocaleString('en-IN')}`, currentProduct.image, s.size);
    closeProductPage();
    openCart();
  };

  pp.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductPage() {
  document.getElementById('productPage').classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('productPageClose').addEventListener('click', closeProductPage);

function selectSize(i) {
  currentSizeIndex = i;
  document.querySelectorAll('.pp-size-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === i);
  });
  updatePPPrice();
}

function updatePPPrice() {
  if (!currentProduct) return;
  const s = currentProduct.sizes[currentSizeIndex];
  const total = s.price + (engravingSelected ? 499 : 0);
  document.getElementById('ppPrice').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function updateEngraving() {
  engravingSelected = document.getElementById('ppEngrave').checked;
  updatePPPrice();
}

// ===== CART =====
function addToCart(name, priceStr, image, size) {
  const priceNum = parseInt(priceStr.replace(/[₹,]/g, ''));
  cart.push({ name, price: priceNum, image, size, id: Date.now() });
  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const itemsDiv = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  badge.style.display = cart.length > 0 ? 'flex' : 'none';
  badge.textContent = cart.length;

  if (cart.length === 0) {
    itemsDiv.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    totalEl.textContent = '₹0';
    return;
  }

  itemsDiv.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">${item.size}</p>
        <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('active');
  document.getElementById('cartSidebar').classList.add('active');
}
function closeCart() {
  document.getElementById('cartOverlay').classList.remove('active');
  document.getElementById('cartSidebar').classList.remove('active');
}
document.getElementById('cartNavIcon').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

// ===== QUIZ =====
let quizStep = 1;
let quizAnswers = {};

function openQuiz() {
  quizStep = 1;
  quizAnswers = {};
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
  document.getElementById('quizResult').classList.remove('active');
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('quizOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeQuiz() {
  document.getElementById('quizOverlay').classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('quizNavBtn').addEventListener('click', (e) => { e.preventDefault(); openQuiz(); });
document.getElementById('quizMobileBtn').addEventListener('click', (e) => {
  e.preventDefault();
  hamburger.classList.remove('active');
  mobileNav.classList.remove('active');
  document.body.style.overflow = '';
  openQuiz();
});
document.getElementById('quizClose').addEventListener('click', closeQuiz);

// quiz options
document.querySelectorAll('.quiz-option').forEach(opt => {
  opt.addEventListener('click', function () {
    const step = this.closest('.quiz-step');
    step.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    this.classList.add('selected');
    quizAnswers[quizStep] = this.dataset.value;

    setTimeout(() => {
      quizStep++;
      if (quizStep <= 3) {
        document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.quiz-step[data-step="${quizStep}"]`).classList.add('active');
      } else {
        showQuizResult();
      }
    }, 400);
  });
});

function showQuizResult() {
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  const result = document.getElementById('quizResult');
  result.classList.add('active');

  // Determine best match based on answers
  let match;
  const mood = quizAnswers[1];
  const notes = quizAnswers[3];

  if (mood === 'bold' && (notes === 'woody' || notes === 'spicy')) {
    match = products[0]; // Solenne Noir
  } else if (mood === 'romantic' && (notes === 'floral' || notes === 'citrus')) {
    match = products[1]; // Fleur D'Or
  } else if (mood === 'artistic') {
    match = products[2]; // Élixir 27
  } else if (mood === 'bold' && notes === 'floral') {
    match = products[3]; // Nuit Royale
  } else if (mood === 'fresh') {
    match = products[5]; // Lumière Blanche
  } else {
    match = products[4]; // Velvet Obsession
  }

  document.getElementById('quizResultName').textContent = match.name;
  document.getElementById('quizResultDesc').textContent = match.desc;
  document.getElementById('quizShopBtn').onclick = () => {
    closeQuiz();
    openProductPage(match.id);
  };
}

// ===== COUNTDOWN TIMER (Limited Edition) =====
function initCountdown() {
  // End date: 30 days from now
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 30);

  function update() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}
initCountdown();

// ===== SCROLL REVEAL =====
function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .product-card, .testimonial-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => {
    if (!el.classList.contains('revealed')) {
      observer.observe(el);
    }
  });
}
setupScrollReveal();

// ===== PARALLAX EFFECT (Brand Story) =====
window.addEventListener('scroll', () => {
  const storyBg = document.getElementById('storyBg');
  if (storyBg) {
    const storySection = document.getElementById('story');
    const rect = storySection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const scrolled = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      storyBg.style.transform = `translateY(${scrolled * 60 - 30}px)`;
    }
  }
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PAGE TRANSITION FADE =====
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});
