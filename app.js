/**
 * AFTERHOURS NYC — EDITORIAL FASHION STOREFRONT
 * Contemporary Fashion, Tailored Eveningwear, Statement Footwear.
 */

// 1. PRODUCT CATALOGUE
const products = [
  {
    id: 'blazer',
    name: 'After Dark Blazer',
    type: 'Clothing',
    price: 385,
    color: 'Midnight',
    image: 'photo-1539109136881-3be0616acf4b',
    desc: 'Structured double-breasted wool-twill with sculpted lapels. Cut sharp for midnight arrivals and long Soho conversations.',
    silhouette: 'Oversized structured tailoring'
  },
  {
    id: 'trouser',
    name: 'Fifth Avenue Trouser',
    type: 'Clothing',
    price: 245,
    color: 'Ink',
    image: 'photo-1483985988355-763728e1935b',
    desc: 'High-rise pleated wide leg cut from fluid Japanese crepe. Moves like liquid silk across evening crosswalks.',
    silhouette: 'Relaxed architectural drape'
  },
  {
    id: 'top',
    name: 'Soho Sculpted Top',
    type: 'Clothing',
    price: 175,
    color: 'Ivory',
    image: 'photo-1529139574466-a303027c1d8b',
    desc: 'Asymmetric gathered neckline with contour seam construction. Modernist simplicity in warm off-white.',
    silhouette: 'Sculptural asymmetric contour'
  },
  {
    id: 'dress',
    name: 'Midnight Slip Dress',
    type: 'Clothing',
    price: 410,
    color: 'Oxblood',
    image: 'photo-1515886657613-9f3515b0c78f',
    desc: 'Bias-cut heavyweight silk satin with an open low back. Deep nocturnal oxblood that catches the city lights.',
    silhouette: 'Fluid bias-cut evening drape'
  },
  {
    id: 'pump',
    name: 'Uptown Leather Pump',
    type: 'Heels',
    price: 325,
    color: 'Black leather',
    image: 'photo-1543163521-1bf539c55dd2',
    desc: 'Pointed toe 95mm pump crafted from Italian calfskin. A razor-sharp silhouette designed for Fifth Avenue dusk.',
    silhouette: '95mm razor pointed stiletto'
  },
  {
    id: 'strappy',
    name: 'Redline Strappy Heel',
    type: 'Heels',
    price: 295,
    color: 'Oxblood',
    image: 'photo-1514989940723-e8e51635b782',
    desc: 'Minimalist leather cord straps with sculptural heel shank. Deep oxblood lacquer accentuates the arch.',
    silhouette: 'Bare ankle cord silhouette'
  },
  {
    id: 'sculpted',
    name: 'No. 9 Sculpted Heel',
    type: 'Heels',
    price: 350,
    color: 'Warm ivory',
    image: 'photo-1515347619252-60a4bf4fff4f',
    desc: 'Architectural block-heel prism finished in bone ivory. Inspired by contemporary Tribeca gallery architecture.',
    silhouette: 'Geometric prism block statement'
  },
  {
    id: 'stiletto',
    name: 'Last Train Stiletto',
    type: 'Heels',
    price: 310,
    color: 'Midnight',
    image: 'photo-1560343090-f0409e92791a',
    desc: 'Satin slingback stiletto with metallic cigarette heel. The definitive finishing touch for missing the 2:00 AM train.',
    silhouette: 'Cigarette stiletto slingback'
  }
];

// Utility Helpers
const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const photo = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const clamp01 = n => Math.max(0, Math.min(1, n));

// 2. TOAST NOTIFICATION
const toast = document.querySelector('#toast-notify');
const toastText = document.querySelector('#toast-text');
let toastTimer = null;
function showToast(msg) {
  if (!toast) return;
  toastText.textContent = msg;
  toast.classList.add('show');
  toast.setAttribute('aria-hidden', 'false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    toast.setAttribute('aria-hidden', 'true');
  }, 2600);
}

// 3. SHOPPING BAG STATE & LOGIC
let bag = {};
const drawer = document.querySelector('.bag-drawer');
const scrim = document.querySelector('.scrim');

function renderBag() {
  const totalCount = Object.values(bag).reduce((a, b) => a + b, 0);
  document.querySelector('.bag-count').textContent = totalCount;
  const list = document.querySelector('.bag-items');
  list.innerHTML = '';
  let total = 0;

  for (const [id, qty] of Object.entries(bag)) {
    const p = products.find(x => x.id === id);
    if (!p) continue;
    total += p.price * qty;
    const row = document.createElement('div');
    row.className = 'bag-item';
    row.innerHTML = `
      <div class="bag-thumb" style="background-image:url('${photo(p.image, 300)}')"></div>
      <div>
        <div class="bag-item-name">${p.name}</div>
        <div class="bag-item-type">${p.type.toUpperCase()} · ${money(p.price)}</div>
        <div class="quantity">
          <button data-qty="${id}" data-delta="-1" aria-label="Decrease ${p.name} quantity">−</button>
          <span>${qty}</span>
          <button data-qty="${id}" data-delta="1" aria-label="Increase ${p.name} quantity">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${id}">REMOVE</button>
    `;
    list.append(row);
  }
  document.querySelector('.subtotal').textContent = money(total);
}

function openBag() {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  scrim.classList.add('show');
}
function closeBag() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('show');
}

function addToBag(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  bag[productId] = (bag[productId] || 0) + 1;
  renderBag();
  showToast(`${p.name.toUpperCase()} ADDED TO BAG`);
}

document.body.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add;
    addToBag(id);
    const old = add.innerHTML;
    add.textContent = 'ADDED ✓';
    setTimeout(() => { add.innerHTML = old; }, 1100);
  }
  const q = e.target.closest('[data-qty]');
  if (q) {
    bag[q.dataset.qty] += Number(q.dataset.delta);
    if (bag[q.dataset.qty] <= 0) delete bag[q.dataset.qty];
    renderBag();
  }
  const rm = e.target.closest('[data-remove]');
  if (rm) {
    delete bag[rm.dataset.remove];
    renderBag();
  }
});

document.querySelector('.bag-toggle').addEventListener('click', openBag);
document.querySelector('.bag-close').addEventListener('click', closeBag);
scrim.addEventListener('click', closeBag);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeBag();
});

// Mobile navigation menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const topbarNav = document.querySelector('.topbar nav');
menuToggle.addEventListener('click', () => {
  topbarNav.classList.toggle('open');
  menuToggle.textContent = topbarNav.classList.contains('open') ? '×' : '＋';
});
topbarNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  topbarNav.classList.remove('open');
  menuToggle.textContent = '＋';
}));

// Newsletter form submission
document.querySelector('#signup').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.querySelector('#email');
  const msg = document.querySelector('.signup-message');
  if (!input.checkValidity()) {
    input.reportValidity();
    return;
  }
  msg.textContent = 'Thank you — your address stays in this demo and was not sent.';
  input.value = '';
  showToast('THANK YOU FOR JOINING AFTERHOURS NYC');
});

// Render Product Catalogue in #collection
const productRoot = document.querySelector('#products');
products.forEach(p => {
  const card = document.createElement('article');
  card.className = 'product';
  card.dataset.type = p.type;
  card.innerHTML = `
    <div class="product-img" role="img" aria-label="Editorial image for ${p.name}" style="background-image:url('${photo(p.image)}')">
      <button class="quick-add" data-add="${p.id}">ADD TO BAG&nbsp; +</button>
    </div>
    <div class="product-info">
      <div>
        <div class="product-name">${p.name}</div>
        <div class="product-category">${p.type.toUpperCase()} · ${p.color.toUpperCase()}</div>
      </div>
      <span class="product-price">${money(p.price)}</span>
    </div>
  `;
  productRoot.append(card);
});

// Category filtering in #collection
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  b.classList.add('active');
  productRoot.querySelectorAll('.product').forEach(p => {
    p.hidden = b.dataset.filter !== 'All' && p.dataset.type !== b.dataset.filter;
  });
}));

// 4. THE ROTATION — INTERACTIVE PRODUCT SHOWCASE
const rotationSection = document.querySelector('#rotation');
const orbitNodesContainer = document.querySelector('#orbit-nodes');

// Inspector Elements
const inspCategoryBadge = document.querySelector('#insp-category-badge');
const inspIndexBadge = document.querySelector('#insp-index-badge');
const inspTitle = document.querySelector('#insp-title');
const inspCategory = document.querySelector('#insp-category');
const inspPrice = document.querySelector('#insp-price');
const inspDesc = document.querySelector('#insp-desc');
const inspSilhouette = document.querySelector('#insp-silhouette');
const inspAddBtn = document.querySelector('#insp-add-btn');
const inspViewBtn = document.querySelector('#insp-view-btn');

// Orbit state
let orbitAngle = 0; // Current rotation angle in radians
let targetOrbitAngle = 0; // Target angle driven by scroll or manual selection
let activeIndex = 0;
const N = products.length; // 8 items total
const orbitNodes = [];

// Create Orbit Product Cards
products.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'orbit-card';
  card.dataset.index = i;
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${p.name}, ${money(p.price)}`);
  
  card.innerHTML = `
    <div class="orbit-card-img" style="background-image:url('${photo(p.image, 600)}')"></div>
    <div class="orbit-card-badge mono"><strong>0${i + 1}</strong> / 08</div>
    <div class="orbit-card-foot">
      <span class="name">${p.name}</span>
      <span class="price">${money(p.price)}</span>
    </div>
  `;

  // Clicking an orbit card rotates it to the foreground
  card.addEventListener('click', () => {
    rotateToIndex(i);
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      rotateToIndex(i);
    }
  });

  orbitNodesContainer.append(card);
  orbitNodes.push(card);
});

// Calculate Orbit Geometry and Update Item Transforms
function updateOrbitGeometry() {
  const isMobile = window.innerWidth <= 640;
  const isTablet = window.innerWidth <= 960 && !isMobile;
  
  // Radius X and Y (elliptical orbit with perspective depth)
  const Rx = isMobile ? Math.min(160, window.innerWidth * 0.40) : (isTablet ? Math.min(300, window.innerWidth * 0.38) : Math.min(420, window.innerWidth * 0.34));
  const Ry = isMobile ? Math.min(95, window.innerHeight * 0.14) : (isTablet ? Math.min(150, window.innerHeight * 0.20) : Math.min(210, window.innerHeight * 0.25));

  let closestDistance = Infinity;
  let newActiveIndex = activeIndex;

  for (let i = 0; i < N; i++) {
    // Base angle for item i
    const baseAngle = (i / N) * Math.PI * 2;
    // Current angle
    const theta = baseAngle + orbitAngle;

    // We position items: front is at bottom center (cos = 1, y = +Ry)
    // x = sin(theta) * Rx
    // y = cos(theta) * Ry
    // z = cos(theta) (1 = foreground, -1 = background)
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    const x = sinT * Rx;
    const y = cosT * Ry;
    const z = cosT; // -1 to +1

    // Depth scale: 0.65 to 1.18
    const normZ = (z + 1) / 2; // 0 to 1
    const scale = isMobile ? (0.70 + 0.45 * normZ) : (0.65 + 0.52 * normZ);
    const opacity = isMobile ? (0.45 + 0.55 * normZ) : (0.35 + 0.65 * normZ);
    const zIndex = Math.round(10 + normZ * 90);
    const blur = normZ < 0.4 ? `blur(${((0.4 - normZ) * 4).toFixed(1)}px)` : 'none';

    const node = orbitNodes[i];
    node.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    node.style.opacity = opacity.toFixed(2);
    node.style.zIndex = zIndex;
    node.style.filter = blur;

    // Angular distance to front (where cosT is maximum / angle = 0 mod 2PI)
    // We can evaluate difference from 0:
    const normalizedAngle = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const distToFront = Math.min(normalizedAngle, Math.PI * 2 - normalizedAngle);

    if (distToFront < closestDistance) {
      closestDistance = distToFront;
      newActiveIndex = i;
    }
  }

  // Update active item if changed
  if (newActiveIndex !== activeIndex) {
    setActivePiece(newActiveIndex);
  }
}

function setActivePiece(index) {
  activeIndex = index;
  const p = products[index];
  if (!p) return;

  // Active class on cards
  orbitNodes.forEach((node, idx) => {
    node.classList.toggle('active-piece', idx === index);
  });

  // Update Inspector
  if (inspCategoryBadge) inspCategoryBadge.textContent = `AFTERHOURS · ${p.type.toUpperCase()}`;
  if (inspIndexBadge) inspIndexBadge.textContent = `PIECE 0${index + 1} / 0${N}`;
  if (inspTitle) inspTitle.textContent = p.name;
  if (inspCategory) inspCategory.textContent = `${p.type.toUpperCase()} · ${p.color.toUpperCase()}`;
  if (inspPrice) inspPrice.textContent = money(p.price);
  if (inspDesc) inspDesc.textContent = p.desc;
  if (inspSilhouette) inspSilhouette.textContent = `SILHOUETTE: ${p.silhouette.toUpperCase()}`;
}

// Rotate Orbit to specific product index
function rotateToIndex(index) {
  // To bring index to front (angle = 0):
  // (index / N) * 2PI + orbitAngle = 0 (mod 2PI)
  // targetAngle = - (index / N) * 2PI
  const currentBase = - (index / N) * Math.PI * 2;
  // Choose nearest equivalent angle to avoid jumping multiple revolutions
  const diff = Math.atan2(Math.sin(currentBase - orbitAngle), Math.cos(currentBase - orbitAngle));
  targetOrbitAngle = orbitAngle + diff;
  animateOrbitToTarget();
}

let orbitRaf = 0;
function animateOrbitToTarget() {
  cancelAnimationFrame(orbitRaf);
  function step() {
    const delta = targetOrbitAngle - orbitAngle;
    if (Math.abs(delta) > 0.002) {
      orbitAngle += delta * 0.18;
      updateOrbitGeometry();
      orbitRaf = requestAnimationFrame(step);
    } else {
      orbitAngle = targetOrbitAngle;
      updateOrbitGeometry();
    }
  }
  orbitRaf = requestAnimationFrame(step);
}

// Arrow Navigation controls
document.querySelector('#orbit-prev-btn')?.addEventListener('click', () => {
  const nextIdx = (activeIndex - 1 + N) % N;
  rotateToIndex(nextIdx);
});
document.querySelector('#orbit-next-btn')?.addEventListener('click', () => {
  const nextIdx = (activeIndex + 1) % N;
  rotateToIndex(nextIdx);
});

// Inspector Actions
inspAddBtn?.addEventListener('click', () => {
  const activeProduct = products[activeIndex];
  if (activeProduct) {
    addToBag(activeProduct.id);
  }
});
inspViewBtn?.addEventListener('click', () => {
  const activeProduct = products[activeIndex];
  if (activeProduct) {
    // Activate corresponding filter in catalogue
    const filterBtn = document.querySelector(`.filter[data-filter="${activeProduct.type}"]`);
    if (filterBtn) filterBtn.click();
  }
});

// Category links that jump to the category's first piece in rotation
document.querySelectorAll('[data-category-target]').forEach(link => {
  link.addEventListener('click', e => {
    const idx = products.findIndex(p => p.type === link.dataset.categoryTarget);
    if (idx < 0 || !rotationSection) return;
    e.preventDefault();
    const rotTop = rotationSection.getBoundingClientRect().top + window.scrollY;
    const totalScrollTravel = Math.max(0, rotationSection.offsetHeight - window.innerHeight);
    const targetY = rotTop + (N > 1 ? (idx / (N - 1)) * totalScrollTravel : 0);
    window.scrollTo({ top: targetY, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    if (reduceMotion.matches) rotateToIndex(idx);
  });
});

// Interactive touch and mouse drag to revolve the circular orbit manually
const orbitStageEl = document.querySelector('#orbit-stage');
let isOrbitDragging = false;
let orbitDragStartX = 0;
let orbitDragStartAngle = 0;
let orbitDragLastX = 0;
let orbitDragVel = 0;

if (orbitStageEl) {
  orbitStageEl.addEventListener('pointerdown', e => {
    // If clicking a card, let the card click fire
    if (e.target.closest('.orbit-card')) return;
    isOrbitDragging = true;
    orbitDragStartX = e.clientX;
    orbitDragLastX = e.clientX;
    orbitDragStartAngle = orbitAngle;
    orbitDragVel = 0;
    cancelAnimationFrame(orbitRaf);
    orbitStageEl.setPointerCapture(e.pointerId);
  });

  orbitStageEl.addEventListener('pointermove', e => {
    if (!isOrbitDragging) return;
    const dx = e.clientX - orbitDragStartX;
    orbitDragVel = (e.clientX - orbitDragLastX) * 0.003;
    orbitDragLastX = e.clientX;
    orbitAngle = orbitDragStartAngle - (dx * 0.0045);
    updateOrbitGeometry();
  });

  const endOrbitDrag = () => {
    if (!isOrbitDragging) return;
    isOrbitDragging = false;
    let inertia = orbitDragVel;
    function inertiaStep() {
      if (Math.abs(inertia) > 0.0005) {
        orbitAngle -= inertia;
        inertia *= 0.92;
        updateOrbitGeometry();
        requestAnimationFrame(inertiaStep);
      } else {
        rotateToIndex(activeIndex);
      }
    }
    requestAnimationFrame(inertiaStep);
  };

  orbitStageEl.addEventListener('pointerup', endOrbitDrag);
  orbitStageEl.addEventListener('pointercancel', endOrbitDrag);
}

// Initial active setup
setActivePiece(0);
updateOrbitGeometry();

// 5. GLOBAL SCROLL MOTION SYSTEM & PAGE CHOREOGRAPHY
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const city = document.querySelector('.city-sequence');
const cityA = document.querySelector('.city-image-a');
const cityB = document.querySelector('.city-image-b');
const cityTitle = city?.querySelector('.interlude-title');
const lookbook = document.querySelector('#lookbook');
const lookTrack = lookbook?.querySelector('.lookbook-track');
const lookProgress = lookbook?.querySelector('.look-progress i');
const lookCount = lookbook?.querySelector('.look-progress-count');

let lookTravel = 0;
let motionPending = false;

function measureLookbook() {
  if (!lookbook || !lookTrack) return;
  if (reduceMotion.matches || window.innerWidth <= 800) {
    lookTravel = 0;
    lookbook.style.height = 'auto';
    return;
  }
  lookTrack.style.transform = 'translate3d(0,0,0)';
  lookTravel = Math.max(0, lookTrack.scrollWidth - window.innerWidth);
  lookbook.style.height = `${window.innerHeight + lookTravel}px`;
}
measureLookbook();

function updateMotion() {
  motionPending = false;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatio = maxScroll ? window.scrollY / maxScroll : 0;
  
  // Progress line at top
  const progressEl = document.querySelector('.progress');
  if (progressEl) progressEl.style.width = `${scrollRatio * 100}%`;

  if (reduceMotion.matches) return;

  // Hero parallax
  const hero = document.querySelector('.hero');
  if (hero) {
    const hr = hero.getBoundingClientRect();
    const hp = clamp01(-hr.top / Math.max(1, hr.height));
    const hImg = hero.querySelector('.hero-image');
    const hCopy = hero.querySelector('.hero-copy');
    const hMeta = hero.querySelector('.hero-meta');
    const hFoot = hero.querySelector('.hero-foot');
    if (hImg) hImg.style.transform = `scale(${1.04 + hp * 0.12}) translate3d(0, ${hp * 3}%, 0)`;
    if (hCopy) {
      hCopy.style.transform = `translate3d(0, ${-hp * 110}px, 0)`;
      hCopy.style.opacity = String(Math.max(0, 1 - hp * 1.3));
    }
    if (hMeta) hMeta.style.transform = `translate3d(0, ${-hp * 35}px, 0)`;
    if (hFoot) hFoot.style.opacity = String(1 - hp * 1.4);
  }

  // City sequence sticky scrub
  if (city && cityA && cityB && cityTitle) {
    const cr = city.getBoundingClientRect();
    const cp = clamp01(-cr.top / Math.max(1, cr.height - window.innerHeight));
    cityA.style.transform = `translate3d(${(1 - cp) * 17}vw, ${(1 - cp) * 7}vh, 0) scale(${0.88 + cp * 0.12})`;
    cityB.style.transform = `translate3d(${(cp - 1) * 18}vw, ${(1 - cp) * 8}vh, 0) scale(${0.90 + cp * 0.10})`;
    cityTitle.style.transform = `translate3d(${(cp - 0.5) * -18}vw, ${(cp - 0.5) * -20}px, 0)`;
    cityTitle.style.opacity = String(0.72 + Math.sin(cp * Math.PI) * 0.28);
    const c = Math.round(245 - (245 - 20) * cp);
    const g = Math.round(240 - (240 - 20) * cp);
    const b = Math.round(232 - (232 - 20) * cp);
    city.style.backgroundColor = `rgb(${c} ${g} ${b})`;
    city.style.color = cp > 0.64 ? '#f5f0e8' : '#111';
  }

  // Manifesto lines reveal
  const manifesto = document.querySelector('.manifesto');
  if (manifesto) {
    const mr = manifesto.getBoundingClientRect();
    const mp = clamp01((window.innerHeight - mr.top) / (window.innerHeight + mr.height));
    const mCopy = manifesto.querySelector('.manifesto-copy');
    if (mCopy) mCopy.style.transform = `translate3d(0, ${(mp - 0.5) * -18}px, 0)`;
    manifesto.querySelectorAll('.manifesto-line').forEach((line, i) => {
      const dir = i === 1 ? -1 : 1;
      line.style.transform = `translate3d(${(1 - mp) * dir * 12}vw, 0, 0)`;
      line.style.opacity = String(clamp01((mp - 0.04 - i * 0.06) * 3.2));
    });
    const mBg = manifesto.querySelector('.manifesto-bg');
    if (mBg) mBg.style.transform = `scale(${1.08 - mp * 0.07}) translate3d(0, ${(mp - 0.5) * -5}%, 0)`;
  }

  // Category Duo Parallax
  document.querySelectorAll('.category').forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const p = clamp01((window.innerHeight - r.top) / (window.innerHeight + r.height));
    el.style.transform = `translate3d(${(i === 0 ? 1 : -1) * (1 - p) * Math.min(80, window.innerWidth * 0.07)}px, 0, 0)`;
    const img = el.querySelector('.category-image');
    const copy = el.querySelector('.category-copy');
    if (img) img.style.transform = `scale(${1.1 - p * 0.1}) translate3d(0, ${(p - 0.5) * -4}%, 0)`;
    if (copy) {
      copy.style.transform = `translate3d(0, ${(1 - p) * 35}px, 0)`;
      copy.style.opacity = String(clamp01(p * 2));
    }
  });

  // SCROLL-CONTROLLED CIRCULAR ROTATION (THE ROTATION)
  if (rotationSection && !isOrbitDragging) {
    const rotRect = rotationSection.getBoundingClientRect();
    const totalScrollTravel = rotationSection.offsetHeight - window.innerHeight;
    if (totalScrollTravel > 0) {
      const scrollProgress = clamp01(-rotRect.top / totalScrollTravel);

      // Full rotation: rotates through products 0 to 7
      // Multiplier (7 / 8) * 2PI ensures product 0 starts in front and product 7 ends in front
      const span = ((N - 1) / N) * Math.PI * 2;
      targetOrbitAngle = -scrollProgress * span;
      animateOrbitToTarget();
    }
  }

  // Lookbook Horizontal Track
  if (lookbook && lookTravel > 0 && lookTrack && lookProgress && lookCount) {
    const lr = lookbook.getBoundingClientRect();
    const p = clamp01(-lr.top / Math.max(1, lookbook.offsetHeight - window.innerHeight));
    lookTrack.style.transform = `translate3d(${-lookTravel * p}px, 0, 0)`;
    lookProgress.style.width = `${p * 100}%`;
    lookCount.textContent = `${String(Math.min(5, Math.floor(p * 5) + 1)).padStart(2, '0')} / 05`;
  }

  // Invite section
  const invite = document.querySelector('.invite');
  if (invite) {
    const ir = invite.getBoundingClientRect();
    const ip = clamp01((window.innerHeight - ir.top) / (window.innerHeight + ir.height));
    const invImg = invite.querySelector('.invite-image');
    const invContent = invite.querySelector('.invite-content');
    if (invImg) invImg.style.clipPath = `inset(${(1 - ip) * 13}% ${(1 - ip) * 8}% round 0px)`;
    if (invContent) invContent.style.transform = `translate3d(0, ${(1 - ip) * 45}px, 0)`;
  }
}

function requestMotion() {
  if (!motionPending) {
    motionPending = true;
    requestAnimationFrame(updateMotion);
  }
}

window.addEventListener('scroll', requestMotion, { passive: true });
window.addEventListener('resize', () => {
  measureLookbook();
  updateOrbitGeometry();
  requestMotion();
}, { passive: true });
reduceMotion.addEventListener?.('change', () => {
  measureLookbook();
  requestMotion();
});

// Intersection observer for entrance reveals
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.interlude-title, .manifesto-copy, .category-copy, .collection-head, .product, .lookbook-title, .look-photo, .invite-content').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Initial measurement and animation update
requestMotion();
