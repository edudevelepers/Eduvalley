// ============================================
// EDU VALLEY College - Main JavaScript
// Modern UI with Smooth Animations
// ============================================

// Page Loader
// window.addEventListener('load', function() {
//   const loader = document.querySelector('.page-loader');
//   if (loader) {
//     setTimeout(() => {
//       loader.classList.add('hidden');
//       // Initialize scroll animations after loader is hidden
//       setTimeout(() => {
//         initScrollAnimations();
//       }, 600);
//     }, 1000); // Minimum loader display time for smooth experience
//   }
// });

document.addEventListener('DOMContentLoaded', function () {
  // Initialize all components
  // initPageLoader();
  initMobileMenu();
  initDropdowns();
  initCourseCarousel();
  initFormValidation();
  initSmoothScroll();
  initActiveNavLink();
  initToastNotifications();
  initImageLoading();
});

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const hamburger = document.querySelector('.menu-toggle, .hamburger');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.overlay');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-dropdown-item');

  if (!hamburger || !mobileDrawer) return;

  function openDrawer() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('active');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('active');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (mobileDrawer.classList.contains('active')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1023 && mobileDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

// ============================================
// DROPDOWN MENUS
// ============================================
function initDropdowns() {
  // Desktop dropdowns (hover-based, handled by CSS)
  // Mobile accordion dropdowns
  const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

  mobileDropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function () {
      const dropdownMenu = this.nextElementSibling;
      const arrow = this.querySelector('.dropdown-arrow');

      // Toggle active class
      dropdownMenu.classList.toggle('active');

      // Rotate arrow
      if (arrow) {
        arrow.style.transform = dropdownMenu.classList.contains('active')
          ? 'rotate(180deg)'
          : 'rotate(0deg)';
      }
    });
  });
}

// ============================================
// COURSE CAROUSEL
// ============================================
function initCourseCarousel() {
  const carousel = document.querySelector('.carousel-container');
  if (!carousel) return;

  const track = carousel.querySelector('.carousel-track');
  const items = carousel.querySelectorAll('.carousel-item');
  const prevBtn = carousel.querySelector('.carousel-btn.prev');
  const nextBtn = carousel.querySelector('.carousel-btn.next');
  const dotsContainer = carousel.querySelector('.carousel-dots');

  if (!track || items.length === 0) return;

  let currentIndex = 0;
  const totalItems = items.length;
  let itemsPerView = getItemsPerView();

  function getItemsPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, totalItems - itemsPerView);
  }

  function updateCarousel() {
    // Ensure item width is calculated correctly after elements are rendered
    const itemWidth = items[0]?.offsetWidth || 280; // Fallback to min-width if not rendered yet
    if (itemWidth > 0) {
      track.style.transform = `translateX(-${currentIndex * (itemWidth + 24)}px)`;
    }

    // Update dots
    const dots = dotsContainer?.querySelectorAll('.carousel-dot');
    if (dots) {
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === Math.floor(currentIndex / itemsPerView));
      });
    }

    // Update button states
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= getMaxIndex();
  }

  function renderDots() {
    if (!dotsContainer) return;

    dotsContainer.innerHTML = '';
    const totalDots = Math.ceil(totalItems / itemsPerView);

    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => {
        currentIndex = Math.min(i * itemsPerView, getMaxIndex());
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function nextSlide() {
    if (currentIndex < getMaxIndex()) {
      currentIndex++;
      updateCarousel();
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  }

  // Event listeners
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);

  renderDots();

  // Handle resize
  window.addEventListener('resize', () => {
    itemsPerView = getItemsPerView();
    currentIndex = 0;
    renderDots();
    updateCarousel();
  });

  // Touch/swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < getMaxIndex()) {
        currentIndex++;
      } else if (diff < 0 && currentIndex > 0) {
        currentIndex--;
      }
      updateCarousel();
    }
  }

  // Auto-scroll functionality
  let autoScrollInterval;
  let isUserInteracting = false;

  function startAutoScroll() {
    if (isUserInteracting) return;
    autoScrollInterval = setInterval(() => {
      if (currentIndex < getMaxIndex()) {
        currentIndex++;
        updateCarousel();
      } else {
        // Reset to beginning
        currentIndex = 0;
        updateCarousel();
      }
    }, 2500); // Auto-scroll every 2.5 seconds
  }

  function stopAutoScroll() {
    clearInterval(autoScrollInterval);
  }

  function pauseAutoScrollForInteraction() {
    isUserInteracting = true;
    stopAutoScroll();
    // Resume auto-scroll after 10 seconds of no interaction
    setTimeout(() => {
      isUserInteracting = false;
      startAutoScroll();
    }, 10000);
  }

  // Pause auto-scroll on hover
  carousel.addEventListener('mouseenter', stopAutoScroll);
  carousel.addEventListener('mouseleave', startAutoScroll);

  // Pause auto-scroll on user interaction
  if (prevBtn) prevBtn.addEventListener('click', pauseAutoScrollForInteraction);
  if (nextBtn) nextBtn.addEventListener('click', pauseAutoScrollForInteraction);

  // Pause auto-scroll when dots are clicked
  if (dotsContainer) {
    dotsContainer.addEventListener('click', pauseAutoScrollForInteraction);
  }

  // Start auto-scroll only if there are enough items to scroll and not on mobile
  if (getMaxIndex() > 0) {
    // Delay start to ensure elements are properly rendered
    setTimeout(() => {
      startAutoScroll();
    }, 1000);
  }

  // Initialize
  updateCarousel();
}

// ============================================
// FORM VALIDATION
// ============================================
function initFormValidation() {
  // ============================================
  // CONTACT FORM - GOOGLE APPS SCRIPT SUBMISSION
  // ============================================
  const contactForm = document.getElementById('contactForm');
  const contactFrame = document.getElementById('contactSubmitFrame');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');

  let contactSubmitting = false;

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      let isValid = true;
      const requiredFields = this.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        clearError(field);

        if (!field.value.trim()) {
          showError(field, 'This field is required');
          isValid = false;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
          showError(field, 'Please enter a valid email');
          isValid = false;
        } else if (field.id === 'message' && field.value.trim().length < 20) {
          showError(field, 'Message must be at least 20 characters');
          isValid = false;
        }
      });

      if (!isValid) {
        e.preventDefault();
        showToast('Please complete all required fields.', 'error');
        return;
      }

      // Valid form: allow native POST to Google Apps Script via hidden iframe.
      contactSubmitting = true;

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = 'Sending...';
      }
    });
  }

  if (contactFrame) {
    contactFrame.addEventListener('load', function () {
      if (!contactSubmitting) return;

      contactSubmitting = false;

      if (contactForm) {
        contactForm.reset();
      }

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = 'Send Message';
      }

      showToast(
        'Thank you! Your message has been sent successfully.',
        'success'
      );
    });
  }

// ============================================
// ADMISSION FORM - GOOGLE DRIVE SUBMISSION
// ============================================

const admissionForm =
  document.getElementById('admissionForm');

if (admissionForm) {

  let admissionSubmitting = false;

  const submitButton =
    admissionForm.querySelector(
      'button[type="submit"]'
    );

  const submitFrame =
    document.getElementById(
      'admissionSubmitFrame'
    );


  // Convert file to Base64
  function fileToBase64(file) {

    return new Promise(
      (resolve, reject) => {

        const reader =
          new FileReader();

        reader.onload = () =>
          resolve(reader.result);

        reader.onerror = () =>
          reject(reader.error);

        reader.readAsDataURL(file);
      }
    );
  }


  admissionForm.addEventListener(
    'submit',
    async function (e) {

      e.preventDefault();

      let isValid = true;

      const requiredFields =
        this.querySelectorAll(
          '[required]'
        );


      // ============================
      // EXISTING VALIDATION
      // ============================

      requiredFields.forEach(
        field => {

          clearError(field);

          if (
            field.type === 'file'
          ) {

            if (
              !field.files ||
              field.files.length === 0
            ) {

              showError(
                field,
                'This field is required'
              );

              isValid = false;
            }

            return;
          }


          if (
            !field.value.trim()
          ) {

            showError(
              field,
              'This field is required'
            );

            isValid = false;

          } else if (
            field.id === 'phone' &&
            !isValidPhone(
              field.value
            )
          ) {

            showError(
              field,
              'Please enter a valid phone number'
            );

            isValid = false;

          } else if (
            field.id === 'aadhaar' &&
            !/^\d{12}$/.test(
              field.value
            )
          ) {

            showError(
              field,
              'Aadhaar number must be 12 digits'
            );

            isValid = false;
          }
        }
      );


      if (!isValid) {
        showToast(
          'Please complete all required fields.',
          'error'
        );

        return;
      }


      const photoInput =
        document.getElementById(
          'photoUpload'
        );

      const aadhaarInput =
        document.getElementById(
          'aadhaarUpload'
        );


      const photoFile =
        photoInput.files[0];

      const aadhaarFile =
        aadhaarInput.files[0];


      // ============================
      // FILE SIZE VALIDATION
      // ============================

      const maxFileSize =
        2 * 1024 * 1024;


      if (
        photoFile.size >
        maxFileSize
      ) {

        showToast(
          'Passport photo must be below 2MB.',
          'error'
        );

        return;
      }


      if (
        aadhaarFile.size >
        maxFileSize
      ) {

        showToast(
          'Aadhaar document must be below 2MB.',
          'error'
        );

        return;
      }


      try {

        admissionSubmitting = true;

        if (submitButton) {

          submitButton.disabled =
            true;

          submitButton.textContent =
            'Submitting Application...';
        }


        // ============================
        // PHOTO → BASE64
        // ============================

        const photoBase64 =
          await fileToBase64(
            photoFile
          );

        document.getElementById(
          'photoData'
        ).value =
          photoBase64;

        document.getElementById(
          'photoName'
        ).value =
          photoFile.name;

        document.getElementById(
          'photoType'
        ).value =
          photoFile.type;


        // ============================
        // AADHAAR → BASE64
        // ============================

        const aadhaarBase64 =
          await fileToBase64(
            aadhaarFile
          );

        document.getElementById(
          'aadhaarData'
        ).value =
          aadhaarBase64;

        document.getElementById(
          'aadhaarName'
        ).value =
          aadhaarFile.name;

        document.getElementById(
          'aadhaarType'
        ).value =
          aadhaarFile.type;


        // Native form submit
        admissionForm.submit();


      } catch (error) {

        console.error(
          'Admission submit error:',
          error
        );

        admissionSubmitting =
          false;

        if (submitButton) {

          submitButton.disabled =
            false;

          submitButton.textContent =
            'Submit Application';
        }

        showToast(
          'Unable to submit application. Please try again.',
          'error'
        );
      }
    }
  );


  // ============================
  // SUBMISSION SUCCESS
  // ============================

  if (submitFrame) {

    submitFrame.addEventListener(
      'load',
      function () {

        if (
          !admissionSubmitting
        ) {
          return;
        }

        admissionSubmitting =
          false;


        const successMsg =
          document.querySelector(
            '.success-message'
          );


        if (successMsg) {

          successMsg.style.display =
            'block';

          successMsg.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }


        showToast(
          'Application submitted successfully!',
          'success'
        );


        admissionForm.reset();
        resetAdmissionFilePreviews();


        if (submitButton) {

          submitButton.disabled =
            false;

          submitButton.textContent =
            'Submit Application';
        }


        setTimeout(() => {

          if (successMsg) {

            successMsg.style.display =
              'none';
          }

        }, 10000);
      }
    );
  }
}
// ============================================
// ADMISSION FILE PREVIEW
// ============================================

const photoUpload =
  document.getElementById("photoUpload");

const aadhaarUpload =
  document.getElementById("aadhaarUpload");

const photoPreviewImg =
  document.getElementById("photoPreviewImg");

const photoPreviewText =
  document.getElementById("photoPreviewText");

const aadhaarPreviewImg =
  document.getElementById("aadhaarPreviewImg");

const aadhaarPdfPreview =
  document.getElementById("aadhaarPdfPreview");

const aadhaarPreviewText =
  document.getElementById("aadhaarPreviewText");


let photoPreviewUrl = null;
let aadhaarPreviewUrl = null;


// PHOTO PREVIEW

if (photoUpload) {

  photoUpload.addEventListener(
    "change",
    function () {

      const file = this.files[0];


      if (photoPreviewUrl) {
        URL.revokeObjectURL(
          photoPreviewUrl
        );

        photoPreviewUrl = null;
      }


      if (!file) {

        resetPhotoPreview();

        return;
      }


      if (
        !file.type.startsWith(
          "image/"
        )
      ) {

        resetPhotoPreview();

        photoPreviewText.textContent =
          "Please select an image file";

        return;
      }


      photoPreviewUrl =
        URL.createObjectURL(
          file
        );


      photoPreviewImg.src =
        photoPreviewUrl;


      photoPreviewImg.style.display =
        "block";


      photoPreviewText.style.display =
        "none";
    }
  );
}


// AADHAAR PREVIEW

if (aadhaarUpload) {

  aadhaarUpload.addEventListener(
    "change",
    function () {

      const file =
        this.files[0];


      if (aadhaarPreviewUrl) {

        URL.revokeObjectURL(
          aadhaarPreviewUrl
        );

        aadhaarPreviewUrl = null;
      }


      resetAadhaarPreview();


      if (!file) {
        return;
      }


      aadhaarPreviewUrl =
        URL.createObjectURL(
          file
        );


      // IMAGE

      if (
        file.type.startsWith(
          "image/"
        )
      ) {

        aadhaarPreviewImg.src =
          aadhaarPreviewUrl;


        aadhaarPreviewImg.style.display =
          "block";


        aadhaarPreviewText.style.display =
          "none";
      }


      // PDF

      else if (
        file.type ===
        "application/pdf"
      ) {

        aadhaarPdfPreview.src =
          aadhaarPreviewUrl;


        aadhaarPdfPreview.style.display =
          "block";


        aadhaarPreviewText.style.display =
          "none";
      }


      else {

        aadhaarPreviewText.textContent =
          "Preview not available";

        aadhaarPreviewText.style.display =
          "block";
      }
    }
  );
}


// ============================================
// RESET PHOTO
// ============================================

function resetPhotoPreview() {

  if (photoPreviewUrl) {

    URL.revokeObjectURL(
      photoPreviewUrl
    );

    photoPreviewUrl = null;
  }


  if (photoPreviewImg) {

    photoPreviewImg.src = "";

    photoPreviewImg.style.display =
      "none";
  }


  if (photoPreviewText) {

    photoPreviewText.textContent =
      "No photo selected";

    photoPreviewText.style.display =
      "block";
  }
}


// ============================================
// RESET AADHAAR
// ============================================

function resetAadhaarPreview() {

  if (aadhaarPreviewUrl) {

    URL.revokeObjectURL(
      aadhaarPreviewUrl
    );

    aadhaarPreviewUrl = null;
  }


  if (aadhaarPreviewImg) {

    aadhaarPreviewImg.src = "";

    aadhaarPreviewImg.style.display =
      "none";
  }


  if (aadhaarPdfPreview) {

    aadhaarPdfPreview.src = "";

    aadhaarPdfPreview.style.display =
      "none";
  }


  if (aadhaarPreviewText) {

    aadhaarPreviewText.textContent =
      "No Aadhaar document selected";

    aadhaarPreviewText.style.display =
      "block";
  }
}


// ============================================
// RESET ALL UPLOAD PREVIEWS
// ============================================

function resetAdmissionFilePreviews() {

  resetPhotoPreview();

  resetAadhaarPreview();


  // Base64 hidden fields clear

  const hiddenFields = [
    "photoData",
    "photoName",
    "photoType",
    "aadhaarData",
    "aadhaarName",
    "aadhaarType"
  ];


  hiddenFields.forEach(
    function (id) {

      const field =
        document.getElementById(id);

      if (field) {
        field.value = "";
      }
    }
  );
}

  // Donation Form
  const donationForm = document.getElementById('donationForm');
  if (donationForm) {
    donationForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const amountInput = this.querySelector('input[type="number"]');
      if (amountInput && (!amountInput.value || amountInput.value <= 0)) {
        showError(amountInput, 'Please enter a valid amount');
        return;
      }

      showToast('Thank you for your generosity! Redirecting to payment...', 'success');
    });
  }

  // Newsletter Form (Footer)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput && !isValidEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email');
        return;
      }

      showToast('Thank you for subscribing!', 'success');
      this.reset();
    });
  }
}

function showError(field, message) {
  field.classList.add('error');
  const errorEl = field.parentElement.querySelector('.form-error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}

function clearError(field) {
  field.classList.remove('error');
  const errorEl = field.parentElement.querySelector('.form-error');
  if (errorEl) {
    errorEl.style.display = 'none';
  }
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidPhone(phone) {
  const re = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
  return re.test(phone.replace(/\s/g, ''));
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// ACTIVE NAV LINK
// ============================================
function initActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-link, .mobile-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace('.html', ''))) {
      link.classList.add('active');
    }
  });

  // Special case for home page
  if (currentPath === '/' || currentPath.endsWith('index.html')) {
    navLinks.forEach(link => {
      if (link.getAttribute('href') === 'index.html' || link.getAttribute('href') === '/') {
        link.classList.add('active');
      }
    });
  }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function initToastNotifications() {
  // Create toast container if it doesn't exist
  if (!document.querySelector('.toast-container')) {
    const container = document.createElement('div');
    container.className = 'toast-container';
    container.style.cssText = 'position: fixed; bottom: 24px; right: 24px; z-index: 2000;';
    document.body.appendChild(container);
  }
}

function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    padding: 16px 24px;
    background-color: ${type === 'success' ? '#28a745' : '#CC0000'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    margin-bottom: 12px;
    animation: slideIn 0.3s ease;
  `;

  container.appendChild(toast);

  // Add animation keyframes
  if (!document.querySelector('#toast-animations')) {
    const style = document.createElement('style');
    style.id = 'toast-animations';
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(120%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(120%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // Remove toast after 4 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Make showToast globally available
window.showToast = showToast;

// ============================================
// PAGE LOADER
// ============================================
// function initPageLoader() {
//   // Create page loader if it doesn't exist
//   if (!document.querySelector('.page-loader')) {
//     const loader = document.createElement('div');
//     loader.className = 'page-loader';
//     loader.innerHTML = `
//       <div class="loader-content">
//         <div class="loader-logo">EDU VALLEY</div>
//         <div class="loader-spinner"></div>
//       </div>
//     `;
//     document.body.appendChild(loader);
//   }
// }

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');

  // Add initial styles
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity = '1';
        animationObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => {
    animationObserver.observe(el);
  });
}

// ============================================
// IMAGE LOADING
// ============================================
function initImageLoading() {
  const images = document.querySelectorAll('img');

  images.forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }

    // Handle error
    img.addEventListener('error', () => {
      img.classList.add('loaded');
    });
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', throttle(function () {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  if (window.scrollY > 100) {
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
}, 100));

// ============================================
// ANIMATE ON SCROLL
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.course-card, .event-card, .blog-card, .step-card, .donation-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Add animation class styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(animationStyles);

// ============================================
// COST CHART ANIMATION (Donate Page)
// ============================================
function animateCharts() {
  const chartBars = document.querySelectorAll('.chart-fill');

  chartBars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';

    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
}

// Trigger chart animation when in view
const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCharts();
      chartObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const costChart = document.querySelector('.cost-chart');
if (costChart) {
  chartObserver.observe(costChart);
}

// ============================================
// EVENT FILTER (Events Page)
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const eventItems = document.querySelectorAll('.event-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', function () {
    // Update active state
    filterButtons.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.textContent.toLowerCase().trim();

    eventItems.forEach(item => {
      const category = item.querySelector('.event-tag')?.textContent.toLowerCase() || '';
      const status = item.querySelector('.event-status')?.textContent.toLowerCase() || '';
      const title = item.querySelector('h4')?.textContent.toLowerCase() || '';

      if (
        filter === 'all' ||
        status === filter ||
        category.includes(filter) ||
        title.includes(filter)
      ) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ============================================
// DONATION AMOUNT SELECTION
// ============================================
const donationCards = document.querySelectorAll('.donation-card');
donationCards.forEach(card => {
  card.addEventListener('click', function () {
    // Remove selected state from all cards
    donationCards.forEach(c => c.style.borderColor = 'transparent');

    // Add selected state to clicked card
    this.style.borderColor = '#000000';
    this.style.boxShadow = '0 0 0 2px #000000';

    // Update custom amount input if exists
    const amount = this.querySelector('.donation-amount')?.textContent.replace(/[^0-9]/g, '');
    const customInput = document.querySelector('.custom-donation input');
    if (customInput && amount) {
      customInput.value = amount;
    }
  });
});

// ============================================
// DOWNLOAD QR CODE
// ============================================
const downloadQrBtn = document.querySelector('.download-qr');
if (downloadQrBtn) {
  downloadQrBtn.addEventListener('click', function () {
    const qrImage = document.querySelector('.qr-donate-image img, .qr-code img');
    if (qrImage) {
      const link = document.createElement('a');
      link.href = qrImage.src;
      link.download = 'eduvalley-qr-code.png';
      link.click();
    }
  });
}

// ============================================
// COPY BANK DETAILS
// ============================================
const copyBankBtn = document.querySelector('.copy-bank-details');
if (copyBankBtn) {
  copyBankBtn.addEventListener('click', function () {
    const bankDetails = `
Account Name: EDU VALLEY COLLAGE OF INTEGRATED STUDIES
Bank: SOUTH INDIAN BANK
Branch: KURUVAMBALAM
Account Number: 0741073000000207
IFSC Code: SIBL0000741
Account Type: Savings
    `.trim();

    navigator.clipboard.writeText(bankDetails).then(() => {
      showToast('Bank details copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Failed to copy bank details', 'error');
    });
  });
}

// ============================================
// REAL-TIME FORM VALIDATION
// ============================================
document.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('blur', function () {
    if (this.hasAttribute('required') && !this.value.trim()) {
      showError(this, 'This field is required');
    } else if (this.type === 'email' && this.value && !isValidEmail(this.value)) {
      showError(this, 'Please enter a valid email');
    } else {
      clearError(this);
    }
  });

  field.addEventListener('input', function () {
    if (this.classList.contains('error')) {
      clearError(this);
    }
  });
});

// ============================================
// PRINT FUNCTIONALITY
// ============================================
window.printPage = function () {
  window.print();
};

// ============================================
// SHARE FUNCTIONALITY
// ============================================
window.sharePage = function () {
  if (navigator.share) {
    navigator.share({
      title: 'EDU VALLEY College of Integrated Studies',
      text: 'Empower Versatility - Join EDU VALLEY College',
      url: window.location.href
    }).catch(console.error);
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('Link copied to clipboard!', 'success');
    });
  }
};
/* ============================================
   DONATION CARD SELECT + UPI PAYMENT
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  const UPI_ID = '9061178173@ptyes';
  const PAYEE_NAME = 'EDU VALLEY College of Integrated Studies';

  const donationCards = document.querySelectorAll('.select-donation-card');
  const donationForm = document.getElementById('donationForm');
  const customAmountInput = document.getElementById('customDonationAmount');

  function openUpiPayment(amount, purpose) {
    const donationAmount = Number(amount);

    if (!Number.isFinite(donationAmount) || donationAmount < 100) {
      alert('Minimum donation amount is ₹100.');
      return;
    }

    const paymentParams = new URLSearchParams({
      pa: UPI_ID,
      pn: PAYEE_NAME,
      am: donationAmount.toFixed(2),
      cu: 'INR',
      tn: purpose || 'Donation to EDU VALLEY'
    });

    window.location.href = `upi://pay?${paymentParams.toString()}`;
  }

  donationCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const amount = card.dataset.amount;

      if (!customAmountInput) return;

      customAmountInput.value = amount;

      donationCards.forEach(function (item) {
        item.classList.remove('selected-donation-card');
      });

      card.classList.add('selected-donation-card');

      customAmountInput.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      setTimeout(function () {
        customAmountInput.focus();
      }, 500);
    });
  });

  if (donationForm && customAmountInput) {
    donationForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const amount = customAmountInput.value;

      openUpiPayment(amount, 'Donation to EDU VALLEY');
    });
  }
});