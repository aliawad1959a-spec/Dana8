// ===========================
// Paw Palace Hotel – Main JS
// ===========================

// ---- Language Management ----
let currentLanguage = 'en';

function initLanguage() {
  const saved = localStorage.getItem('pawPalaceLanguage');
  if (saved) {
    currentLanguage = saved;
    applyLanguage();
  }
  updateLanguageToggle();
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
  localStorage.setItem('pawPalaceLanguage', currentLanguage);
  applyLanguage();
  updateLanguageToggle();
}

function applyLanguage() {
  const htmlElement = document.getElementById('htmlElement');
  htmlElement.lang = currentLanguage;
  
  // Apply RTL for Arabic
  if (currentLanguage === 'ar') {
    htmlElement.dir = 'rtl';
    document.body.style.direction = 'rtl';
  } else {
    htmlElement.dir = 'ltr';
    document.body.style.direction = 'ltr';
  }
  
  // Update all translatable elements
  document.querySelectorAll('.translatable').forEach(el => {
    const text = el.getAttribute(`data-${currentLanguage}`);
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (el.tagName === 'OPTION') {
        el.textContent = text;
      } else {
        el.textContent = text;
      }
    }
  });
}

function updateLanguageToggle() {
  const langToggle = document.getElementById('langToggleText');
  if (langToggle) {
    langToggle.textContent = currentLanguage === 'en' ? 'العربية' : 'English';
  }
}

// ---- Text to Speech Function ----
function speakText(event) {
  event.preventDefault();
  event.stopPropagation();
  
  // Find the closest service card or section
  const card = event.target.closest('.service-card') || 
               event.target.closest('.service-detail') ||
               event.target.closest('.package-card');
  
  if (!card) return;
  
  // Get the text to speak
  let textToSpeak = '';
  const description = card.querySelector('p');
  const title = card.querySelector('h3') || card.querySelector('h2');
  
  if (description) {
    textToSpeak = (title ? title.textContent + '. ' : '') + description.textContent;
  }
  
  if (!textToSpeak) return;
  
  // Use Web Speech API
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Change button appearance while speaking
    const btn = event.target;
    btn.style.opacity = '0.5';
    
    utterance.onend = () => {
      btn.style.opacity = '1';
    };
    
    window.speechSynthesis.speak(utterance);
  } else {
    alert('Text to Speech is not supported in your browser');
  }
}

// ---- Sound Effects Functions ----
function playClickSound() {
  const clickSound = document.getElementById('clickSound');
  if (clickSound) {
    clickSound.currentTime = 0;
    clickSound.play().catch(e => console.log('Sound play error:', e));
  }
}

function playDogBarkSound() {
  const barkSound = document.getElementById('dogBarkSound');
  if (barkSound) {
    barkSound.currentTime = 0;
    barkSound.play().catch(e => console.log('Sound play error:', e));
  }
}

// ---- Accessibility Controls ----
let currentFontSize = 100;

function initAccessibilityControls() {
  const container = document.createElement('div');
  container.className = 'accessibility-controls';
  container.innerHTML = `
    <button onclick="decreaseFontSize()" title="Decrease Text Size" aria-label="Decrease text size">−</button>
    <div class="font-size-display" id="fontSizeDisplay">100%</div>
    <button onclick="increaseFontSize()" title="Increase Text Size" aria-label="Increase text size">+</button>
  `;
  document.body.appendChild(container);
  
  // Load saved font size
  const saved = localStorage.getItem('pawPalaceFontSize');
  if (saved) {
    currentFontSize = parseInt(saved);
    applyFontSize();
  }
}

function increaseFontSize() {
  if (currentFontSize < 150) {
    currentFontSize += 10;
    applyFontSize();
  }
}

function decreaseFontSize() {
  if (currentFontSize > 80) {
    currentFontSize -= 10;
    applyFontSize();
  }
}

function applyFontSize() {
  document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + 'px';
  document.getElementById('fontSizeDisplay').textContent = currentFontSize + '%';
  localStorage.setItem('pawPalaceFontSize', currentFontSize);
}

// ---- Page Navigation ----
function showPage(pageName, clickedLink) {
  // Play click sound
  playClickSound();
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + pageName);
  if (target) target.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  if (clickedLink) clickedLink.classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile nav if open
  closeMobileNav();
  
  // Re-init animations
  setTimeout(() => initAnimations(), 100);
}

// ---- Mobile Nav ----
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}

function closeMobileNav() {
  const nav = document.getElementById('mobileNav');
  nav.classList.remove('open');
}

// ---- Testimonials ----
const testimonials = [
  {
    text: '"The best decision I ever made! My golden retriever Max absolutely loved it here. The staff is incredibly attentive and caring."',
    name: 'Sarah Johnson',
    img: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    text: '"Paw Palace exceeded every expectation. My Labrador came back healthier and happier than ever. Truly a luxury experience!"',
    name: 'Michael Chen',
    img: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    text: '"I was nervous leaving my dog for the first time, but the team made both of us feel completely at ease. Five stars!"',
    name: 'Emily Rodriguez',
    img: 'https://randomuser.me/api/portraits/women/68.jpg'
  }
];

let currentTestimonial = 0;

function setTestimonial(index) {
  currentTestimonial = index;
  const t = testimonials[index];
  const textEl = document.getElementById('testimonialText');
  const nameEl = document.getElementById('testimonialName');
  const imgEl = document.getElementById('testimonialImg');

  if (textEl) textEl.textContent = t.text;
  if (nameEl) nameEl.textContent = t.name;
  if (imgEl) imgEl.src = t.img;

  // Update dots
  document.querySelectorAll('.testimonial-dots span').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Auto-rotate testimonials
setInterval(() => {
  const next = (currentTestimonial + 1) % testimonials.length;
  setTestimonial(next);
}, 5000);

// ---- Gallery Filter ----
function filterGallery(category, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Filter items with animation
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    if (category === 'all' || item.dataset.cat === category) {
      item.style.display = 'block';
      item.style.animation = 'none';
      setTimeout(() => {
        item.style.animation = 'fadeIn 0.5s ease-out';
      }, 10);
    } else {
      item.style.display = 'none';
    }
  });
}

// ---- Enhanced Lightbox with Keyboard Navigation ----
let currentLightboxIndex = 0;
let lightboxImages = [];

function openLightbox(item) {
  // Play dog bark sound
  playDogBarkSound();
  
  const img = item.querySelector('img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  
  // Get all visible gallery items
  lightboxImages = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) img'));
  currentLightboxIndex = lightboxImages.findIndex(i => i.src === img.src);
  
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Add animation
  lightboxImg.style.animation = 'none';
  setTimeout(() => {
    lightboxImg.style.animation = 'zoomIn 0.3s ease-out';
  }, 10);
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function nextLightboxImage() {
  if (lightboxImages.length > 0) {
    currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
    const lightboxImg = document.getElementById('lightboxImg');
    lightboxImg.style.animation = 'slideInRight 0.3s ease-out';
    lightboxImg.src = lightboxImages[currentLightboxIndex].src;
    lightboxImg.alt = lightboxImages[currentLightboxIndex].alt;
  }
}

function prevLightboxImage() {
  if (lightboxImages.length > 0) {
    currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    const lightboxImg = document.getElementById('lightboxImg');
    lightboxImg.style.animation = 'slideInLeft 0.3s ease-out';
    lightboxImg.src = lightboxImages[currentLightboxIndex].src;
    lightboxImg.alt = lightboxImages[currentLightboxIndex].alt;
  }
}

// Close lightbox on Escape key and navigate with arrow keys
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'ArrowRight') nextLightboxImage();
    if (e.key === 'ArrowLeft') prevLightboxImage();
  }
});

// ---- Hotspot Functionality ----
function initHotspots() {
  const hotspots = document.querySelectorAll('.hotspot');
  hotspots.forEach(hotspot => {
    hotspot.addEventListener('click', function(e) {
      e.stopPropagation();
      const tooltip = this.querySelector('.hotspot-tooltip');
      if (tooltip) {
        // Close other tooltips
        document.querySelectorAll('.hotspot-tooltip').forEach(t => {
          if (t !== tooltip) t.style.opacity = '0';
        });
        // Toggle current tooltip
        tooltip.style.opacity = tooltip.style.opacity === '1' ? '0' : '1';
      }
    });
  });
  
  // Close hotspots when clicking elsewhere
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.hotspot')) {
      document.querySelectorAll('.hotspot-tooltip').forEach(t => {
        t.style.opacity = '0';
      });
    }
  });
}

// ---- FAQ Toggle ----
function toggleFaq(questionEl) {
  const item = questionEl.parentElement;
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));

  // Open clicked if it was closed
  if (!isOpen) item.classList.add('open');
}

// ---- Form Submissions ----
function submitContactForm(e) {
  e.preventDefault();
  const successMsg = document.getElementById('contactSuccess');
  successMsg.classList.add('show');
  e.target.reset();
  setTimeout(() => successMsg.classList.remove('show'), 5000);
}

function submitBookingForm(e) {
  e.preventDefault();
  const successMsg = document.getElementById('bookingSuccess');
  successMsg.classList.add('show');
  e.target.reset();
  setTimeout(() => successMsg.classList.remove('show'), 6000);
}

// ---- Navbar scroll effect ----
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.12)';
  }
});

// ---- Fade-in animation on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function initAnimations() {
  document.querySelectorAll('.service-card, .package-card, .stat-item, .contact-info-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ---- Service Detail Image Zoom ----
function initImageZoom() {
  const serviceImages = document.querySelectorAll('.service-detail img');
  serviceImages.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function() {
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.getElementById('lightboxImg');
      lightboxImg.src = this.src;
      lightboxImg.alt = this.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

// ---- Add CSS Animations ----
function addAnimationStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideInRight {
      from { transform: translateX(30px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideInLeft {
      from { transform: translateX(-30px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes zoomIn {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}

// ---- Initialize on Page Load ----
document.addEventListener('DOMContentLoaded', function() {
  initAccessibilityControls();
  initLanguage();
  initAnimations();
  initImageZoom();
  initHotspots();
  addAnimationStyles();
});
