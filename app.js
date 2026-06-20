/* --- PROPERTY DATASET --- */
const properties = [
  {
    id: 'monaco-apartment',
    title: 'Monaco Oceanfront Apartment',
    type: 'Apartment',
    status: 'Buy',
    location: 'Monaco',
    locationDetail: 'Avenue Princesse Grace, Monaco Harbor',
    price: 14500000,
    priceString: '$14,500,000',
    beds: 4,
    baths: 5,
    area: 4200,
    tag: 'Premium Apartment',
    img: 'images/property1.png',
    desc: 'Positioned on the top floor of an elite residential tower on Avenue Princesse Grace, this breathtaking beachside duplex apartment offers panoramic views of the Mediterranean Sea and Monaco Yacht Club. Features a private glass elevator, a private heated infinity terrace pool, custom Italian gold-veined marble flooring, and a fully automated Gaggenau kitchen.',
    amenities: ['Private Beach Access', 'Infinity Terrace Pool', 'Smart Home Automation', 'Discrete Private Elevator', '120-Bottle Wine Room', '24/7 Secured Guard Access']
  },
  {
    id: 'beverly-villa',
    title: 'Beverly Hills Modern Villa',
    type: 'Villa',
    status: 'Buy',
    location: 'Beverly Hills',
    locationDetail: 'Mulholland Drive, Beverly Hills, CA',
    price: 28000000,
    priceString: '$28,000,000',
    beds: 6,
    baths: 8,
    area: 12500,
    tag: 'Exclusive Villa',
    img: 'images/property2.png',
    desc: 'An architectural marvel nestled in a private gated enclave off Mulholland Drive. Boasting double-height ceilings, sliding glass walls that merge indoor-outdoor spaces, a full-sized private wellness spa, a soundproof cinema room, a car museum garage, and custom lush landscaping featuring California palms and infinity-edge swimming pools.',
    amenities: ['Zero-edge Infinity Pool', 'Private Wellness Center & Spa', 'State-of-the-Art Cinema', 'Tesla Charging Car Museum', 'Professional Chef Kitchen', 'Advanced Fingerprint Security']
  },
  {
    id: 'alpine-house',
    title: 'Aspen Modern Alpine House',
    type: 'House',
    status: 'Buy',
    location: 'Swiss Alps',
    locationDetail: 'Matterhorn Vista Route, Zermatt, Switzerland',
    price: 18200000,
    priceString: '$18,200,000',
    beds: 5,
    baths: 6,
    area: 6800,
    tag: 'Luxury House',
    img: 'images/property3.png',
    desc: 'A ski-in ski-out timber and stone mountain house positioned at the foot of the iconic Matterhorn in Zermatt. Retaining alpine heritage with solid exposed French oak beams and large open fireplaces, it is modernized with a glass-enclosed indoor swimming pool, a steam room, a sauna, and an outdoor steaming hot tub suspended over the alpine cliff side.',
    amenities: ['Direct Ski-in / Ski-out Access', 'Indoor Swimming Pool', 'Steam Room & Rock Sauna', 'Cliffside Steaming Jacuzzi', 'Bespoke Stone Fireplace', 'Ski Lounge & Boot Room']
  },
  {
    id: 'dubai-commercial',
    title: 'Dubai Commercial Plaza',
    type: 'Commercial',
    status: 'Buy',
    location: 'Dubai',
    locationDetail: 'Business Bay Center, Dubai, UAE',
    price: 45000000,
    priceString: '$45,000,000',
    beds: 0,
    baths: 20,
    area: 45000,
    tag: 'Commercial Space',
    img: 'images/property4.png',
    desc: 'A futuristic Grade-A corporate office plaza rising above Dubai Business Bay. Featuring double-height executive boardrooms, dynamic smart glass windows, ultra-fast fiber infrastructure, keyless face-recognition checkpoints, a rooftop helipad, and panoramic sky lounge spaces looking over Dubai Canal.',
    amenities: ['Executive Boardrooms', 'Rooftop Helipad', 'Smart Glass Windows', 'Face-Recognition Checkpoints', 'Panoramic Sky Lounge', 'Private Executive Parking']
  },
  {
    id: 'malibu-land',
    title: 'Malibu Coastal Land',
    type: 'Land',
    status: 'Buy',
    location: 'Beverly Hills',
    locationDetail: 'Pacific Coast Highway, Malibu, CA',
    price: 12500000,
    priceString: '$12,500,000',
    beds: 0,
    baths: 0,
    area: 87120,
    tag: 'Prime Development Land',
    img: 'images/property5.png',
    desc: 'An ultra-rare beachfront development land lot extending over 2 private acres along the pristine Malibu shoreline. Features zoning approval for a custom 15,000 sq ft modern architectural villa, complete structural soil reports, and fully grandfathered private beach access rights.',
    amenities: ['2 Acres Beachfront Lot', 'Zoned for 15k Sq Ft Villa', 'Grandfathered Beach Rights', 'Structural Reports Ready', 'Private Road Gated Entry', 'Direct PCH Access']
  },
  {
    id: 'monaco-suite',
    title: 'Monaco Yacht Club Suite',
    type: 'Apartment',
    status: 'Rent',
    location: 'Monaco',
    locationDetail: 'Avenue du Port, Monaco Yacht Club',
    price: 25000,
    priceString: '$25,000 / mo',
    beds: 2,
    baths: 2,
    area: 1800,
    tag: 'Luxury Rental',
    img: 'images/property1.png',
    desc: 'An exquisite luxury suite overlooking the Monaco Yacht Club marina. Fully furnished with custom designer pieces, spacious master suite, marble baths, and private terrace offering stunning views of yachts and the harbor.',
    amenities: ['Yacht Harbor Views', 'Fully Furnished', 'Private Terrace', '24/7 Concierge', 'Valet Parking', 'Smart Climate Control']
  },
  {
    id: 'alpine-chalet-rent',
    title: 'Swiss Alps Winter Chalet',
    type: 'House',
    status: 'Rent',
    location: 'Swiss Alps',
    locationDetail: 'Matterhorn Heights, Zermatt, Switzerland',
    price: 35000,
    priceString: '$35,000 / mo',
    beds: 4,
    baths: 4,
    area: 3200,
    tag: 'Seasonal Rental',
    img: 'images/property3.png',
    desc: 'A premier timber chalet available for winter rentals in Zermatt. Featuring ski-in/ski-out convenience, open stone fireplace, bubbling outdoor hot tub, and chef services upon request.',
    amenities: ['Ski-in / Ski-out', 'Outdoor Hot Tub', 'Bespoke Fireplace', 'Panoramic Matterhorn View', 'Steam Shower', 'Private Chef Available']
  }
];

// Load saved properties from localStorage
let savedProperties = JSON.parse(localStorage.getItem('huzaifa_saved_properties')) || [];

/* --- CONSTANTS & DOM ELEMENTS --- */
const propertiesContainer = document.getElementById('properties-container');
const quickSearchForm = document.getElementById('quick-search-form');
const filterBtns = document.querySelectorAll('.filter-btn');

const modal = document.getElementById('property-modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalLocation = document.getElementById('modal-location');
const modalDesc = document.getElementById('modal-desc');
const modalBeds = document.getElementById('modal-beds');
const modalBaths = document.getElementById('modal-baths');
const modalArea = document.getElementById('modal-area');
const modalPrice = document.getElementById('modal-price');
const modalAmenitiesList = document.getElementById('modal-amenities-list');
const inquiryForm = document.getElementById('inquiry-form');

const calculatorPrice = document.getElementById('calc-price');
const calculatorDown = document.getElementById('calc-down');
const calculatorRate = document.getElementById('calc-rate');
const calculatorTerm = document.getElementById('calc-term');

const valPrice = document.getElementById('val-price');
const valDown = document.getElementById('val-down');
const valRate = document.getElementById('val-rate');
const valTerm = document.getElementById('val-term');

const resultMonthly = document.getElementById('result-monthly');
const resultLoan = document.getElementById('result-loan');
const resultDownAmt = document.getElementById('result-down-amt');
const resultTotal = document.getElementById('result-total');

const schedulerForm = document.getElementById('scheduler-form');
const scheduleDateInput = document.getElementById('schedule-date');

const header = document.getElementById('main-header');
const mobileMenuOpen = document.getElementById('mobile-menu-open');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-item');

const toastContainer = document.getElementById('toast-container');

/* --- HELPER FORMATTING FUNCTIONS --- */
function formatCurrency(number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(number);
}

/* --- TOAST NOTIFICATIONS SYSTEM --- */
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
    </div>
    <div class="toast-content">${message}</div>
  `;
  
  toastContainer.appendChild(toast);
  
  // Trigger slide-in
  setTimeout(() => {
    toast.classList.add('active');
  }, 100);
  
  // Trigger slide-out and remove
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

/* --- SCROLL EFFECT ON HEADER --- */
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* --- MOBILE NAV TOGGLE --- */
mobileMenuOpen.addEventListener('click', () => {
  mobileNav.classList.add('active');
  mobileNavOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
  mobileNav.classList.remove('active');
  mobileNavOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileNavOverlay.addEventListener('click', closeMobileMenu);

mobileNavLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* --- PROPERTIES RENDERING --- */
function renderProperties(list) {
  propertiesContainer.innerHTML = '';
  
  if (list.length === 0) {
    propertiesContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 0; color: var(--text-light); font-weight: 500;">
        No properties matched your criteria. Let us source it for you.
      </div>
    `;
    return;
  }

  list.forEach(property => {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.innerHTML = `
      <div class="property-img-box">
        <img src="${property.img}" alt="${property.title}">
        <span class="property-tag">${property.tag}</span>
        <button class="save-property-btn ${savedProperties.includes(property.id) ? 'saved' : ''}" data-id="${property.id}" aria-label="Save Property">
          <svg viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
      <div class="property-content">
        <div class="property-price">${property.priceString}</div>
        <h3 class="property-title">${property.title}</h3>
        <div class="property-location">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          ${property.locationDetail}
        </div>
        <div class="property-specs">
          <div class="spec-item">
            <svg viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>
            ${property.beds} Beds
          </div>
          <div class="spec-item">
            <svg viewBox="0 0 24 24"><path d="M19 12h-1V4c0-1.1-.9-2-2-2h-3v2h3v8H8V4h3V2H8c-1.1 0-2 .9-2 2v8H5c-1.66 0-3 1.34-3 3v5h2v-2h16v2h2v-5c0-1.66-1.34-3-3-3z"/></svg>
            ${property.baths} Baths
          </div>
          <div class="spec-item">
            <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/></svg>
            ${property.area.toLocaleString()} Sq Ft
          </div>
        </div>
        <button class="btn-card" data-id="${property.id}">View Details</button>
      </div>
    `;
    propertiesContainer.appendChild(card);
  });

  // Attach Detail Button Handlers
  const detailBtns = document.querySelectorAll('.btn-card');
  detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const propId = e.currentTarget.getAttribute('data-id');
      const prop = properties.find(p => p.id === propId);
      if (prop) openPropertyModal(prop);
    });
  });

  // Attach Save Button Handlers
  const saveBtns = document.querySelectorAll('.save-property-btn');
  saveBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent card clicks
      const propId = e.currentTarget.getAttribute('data-id');
      if (savedProperties.includes(propId)) {
        savedProperties = savedProperties.filter(id => id !== propId);
        e.currentTarget.classList.remove('saved');
        showToast('Property removed from saved listings.');
      } else {
        savedProperties.push(propId);
        e.currentTarget.classList.add('saved');
        showToast('Property saved to your exclusive collection.');
      }
      localStorage.setItem('huzaifa_saved_properties', JSON.stringify(savedProperties));
    });
  });
}

// Initialize Properties List
renderProperties(properties);

/* --- PORTFOLIO CATEGORY FILTER TABS --- */
filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Toggle active class on buttons
    filterBtns.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');

    const filterVal = e.currentTarget.getAttribute('data-filter');
    if (filterVal === 'all') {
      renderProperties(properties);
    } else {
      const filtered = properties.filter(p => p.type === filterVal);
      renderProperties(filtered);
    }
  });
});

/* --- ADVANCED PROPERTY SEARCH --- */
const toggleAdvancedBtn = document.getElementById('toggle-advanced-btn');
const advancedPanel = document.getElementById('advanced-panel');
const searchPriceSlider = document.getElementById('search-price-slider');
const searchPriceVal = document.getElementById('search-price-val');

toggleAdvancedBtn.addEventListener('click', () => {
  advancedPanel.classList.toggle('active');
  if (advancedPanel.classList.contains('active')) {
    toggleAdvancedBtn.textContent = 'Fewer Filters';
  } else {
    toggleAdvancedBtn.textContent = 'More Filters';
  }
});

searchPriceSlider.addEventListener('input', () => {
  const val = parseInt(searchPriceSlider.value);
  if (val === 50000000) {
    searchPriceVal.textContent = 'Any Price';
  } else {
    searchPriceVal.textContent = formatCurrency(val);
  }
});

/* --- QUICK SEARCH SUBMIT --- */
quickSearchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const selectedLocation = document.getElementById('search-location').value;
  const selectedType = document.getElementById('search-type').value;
  const selectedStatus = document.getElementById('search-status').value;
  const selectedPriceMax = parseInt(searchPriceSlider.value);
  const selectedBeds = document.getElementById('search-beds').value;
  const selectedBaths = document.getElementById('search-baths').value;
  
  let filtered = properties;

  // Location filter
  if (selectedLocation !== 'all') {
    filtered = filtered.filter(p => p.location === selectedLocation);
  }

  // Type filter
  if (selectedType !== 'all') {
    filtered = filtered.filter(p => p.type === selectedType);
  }

  // Listing Status filter (Buy/Rent)
  if (selectedStatus !== 'all') {
    filtered = filtered.filter(p => p.status === selectedStatus);
  }

  // Price Range Slider filter
  filtered = filtered.filter(p => p.price <= selectedPriceMax);

  // Bedrooms filter
  if (selectedBeds !== 'all') {
    const minBeds = parseInt(selectedBeds);
    filtered = filtered.filter(p => p.beds >= minBeds);
  }

  // Bathrooms filter
  if (selectedBaths !== 'all') {
    const minBaths = parseInt(selectedBaths);
    filtered = filtered.filter(p => p.baths >= minBaths);
  }

  // Set the "All Properties" tab to active since we are using custom filter inputs
  filterBtns.forEach(b => b.classList.remove('active'));
  document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

  renderProperties(filtered);

  // Smooth scroll to properties section
  document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
});

/* --- PROPERTY MODAL --- */
function openPropertyModal(property) {
  modalImg.src = property.img;
  modalTag.textContent = property.tag;
  modalTitle.textContent = property.title;
  modalLocation.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    ${property.locationDetail}
  `;
  modalDesc.textContent = property.desc;
  modalBeds.textContent = property.beds;
  modalBaths.textContent = property.baths;
  modalArea.textContent = property.area.toLocaleString();
  modalPrice.textContent = property.priceString;

  // Amenities rendering
  modalAmenitiesList.innerHTML = '';
  property.amenities.forEach(amenity => {
    const item = document.createElement('div');
    item.className = 'amenity-item';
    item.innerHTML = `
      <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      ${amenity}
    `;
    modalAmenitiesList.appendChild(item);
  });

  // Pre-fill scheduler select when viewing detail
  const selectNode = document.getElementById('schedule-property');
  if (property.id.includes('monaco')) selectNode.value = 'monaco';
  else if (property.id.includes('beverly')) selectNode.value = 'beverly';
  else if (property.id.includes('alpine')) selectNode.value = 'alpine';
  else if (property.id.includes('dubai')) selectNode.value = 'dubai';
  else if (property.id.includes('malibu')) selectNode.value = 'malibu';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePropertyModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closePropertyModal);

// Close on clicking overlay background
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closePropertyModal();
  }
});

// Inquiry Form Submission inside modal
inquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Close the modal
  closePropertyModal();
  
  // Reset fields
  inquiryForm.reset();
  
  // Toast confirmation
  setTimeout(() => {
    showToast('Your confidential inquiry has been submitted. A senior portfolio manager will contact you within 2 hours.');
  }, 300);
});

/* --- MORTGAGE INVESTMENT CALCULATOR --- */
function calculateMortgage() {
  const price = parseInt(calculatorPrice.value);
  const downPercent = parseInt(calculatorDown.value);
  const annualInterest = parseFloat(calculatorRate.value);
  const loanTermYears = parseInt(calculatorTerm.value);

  // Update visual text labels
  valPrice.textContent = formatCurrency(price);
  valDown.textContent = `${downPercent}%`;
  valRate.textContent = `${annualInterest}%`;
  valTerm.textContent = `${loanTermYears} Years`;

  // Formulas
  const downPaymentAmt = price * (downPercent / 100);
  const loanAmount = price - downPaymentAmt;
  
  const monthlyInterestRate = (annualInterest / 100) / 12;
  const numberOfPayments = loanTermYears * 12;

  let monthlyPayment = 0;
  if (monthlyInterestRate > 0) {
    monthlyPayment = loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  } else {
    monthlyPayment = loanAmount / numberOfPayments;
  }

  const totalPaymentsAmount = monthlyPayment * numberOfPayments;

  // Display results
  resultMonthly.textContent = formatCurrency(monthlyPayment);
  resultLoan.textContent = formatCurrency(loanAmount);
  resultDownAmt.textContent = formatCurrency(downPaymentAmt);
  resultTotal.textContent = formatCurrency(totalPaymentsAmount);
}

// Add input event listeners to mortgage controls
[calculatorPrice, calculatorDown, calculatorRate, calculatorTerm].forEach(input => {
  input.addEventListener('input', calculateMortgage);
});

// Run calculation initially
calculateMortgage();

/* --- VIEWING RESERVATION DATE VALIDATION & SUBMISSION --- */
// Prevent booking in the past
const today = new Date().toISOString().split('T')[0];
scheduleDateInput.setAttribute('min', today);

schedulerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Clear forms
  schedulerForm.reset();
  
  // Display invitation toast
  showToast('Private invitation requested. Our concierge desk is reviewing scheduling slots and will call to finalize coordinates.');
});

/* --- CLIENT TESTIMONIALS SLIDER --- */
const track = document.getElementById('testimonials-track');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let testimonialTimer;

function goToSlide(index) {
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update dots
  dots.forEach(d => d.classList.remove('active'));
  dots[currentSlide].classList.add('active');
}

function startSliderTimer() {
  testimonialTimer = setInterval(() => {
    currentSlide = (currentSlide + 1) % dots.length;
    goToSlide(currentSlide);
  }, 5000);
}

// Manual slide selection
dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    clearInterval(testimonialTimer);
    const index = parseInt(e.currentTarget.getAttribute('data-index'));
    goToSlide(index);
    startSliderTimer();
  });
});

// Initialize testimonial rotation
startSliderTimer();

/* --- SCROLL REVEAL & COUNTER ANIMATION --- */
const revealElements = document.querySelectorAll('.reveal');
const counterElements = document.querySelectorAll('.highlight-num');

const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      // If the target is the brand philosophy section, trigger counter animations
      if (entry.target.id === 'about') {
        animateCounters();
      }
      
      // Stop observing after it has been revealed to maintain performance
      observer.unobserve(entry.target);
    }
  });
};

const revealObserver = new IntersectionObserver(revealCallback, {
  root: null,
  threshold: 0.15
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;

  counterElements.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const prefix = counter.getAttribute('data-prefix') || '';
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds duration
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Ease out quad formula for smooth decelerating animation
      const easeProgress = progress * (2 - progress);
      
      const currentValue = target * easeProgress;
      
      if (target % 1 === 0) {
        // Integer counter
        counter.textContent = `${prefix}${Math.floor(currentValue)}${suffix}`;
      } else {
        // Float counter (e.g. 2.8)
        counter.textContent = `${prefix}${currentValue.toFixed(1)}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Force exact end value to avoid rounding errors
        if (target % 1 === 0) {
          counter.textContent = `${prefix}${target}${suffix}`;
        } else {
          counter.textContent = `${prefix}${target.toFixed(1)}${suffix}`;
        }
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

/* --- CATEGORY CARDS CLICK TO FILTER --- */
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
  card.addEventListener('click', (e) => {
    const selectedCategory = e.currentTarget.getAttribute('data-category');
    
    // Smooth scroll to properties section
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });

    if (selectedCategory === 'Investment') {
      // For Investment, show all listings and alert the client
      renderProperties(properties);
      
      // Update filter tabs to active "All"
      filterBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

      setTimeout(() => {
        showToast('Huzaifa Properties portfolio specialists are available for bespoke capital growth advice. Showing our full signature collection.');
      }, 500);
    } else {
      // Find matching filter tab button
      const matchBtn = document.querySelector(`.filter-btn[data-filter="${selectedCategory}"]`);
      if (matchBtn) {
        // Trigger click event on the matching filter button
        matchBtn.click();
      } else {
        // Fallback filter
        const filtered = properties.filter(p => p.type === selectedCategory);
        renderProperties(filtered);
        
        filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
      }
    }
  });
});
