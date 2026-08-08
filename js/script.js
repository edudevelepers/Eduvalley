// ============================================
// CONTACT FORM - GOOGLE APPS SCRIPT EMAIL ROUTING
// ============================================

const CONTACT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxCTa1zrFEKxu4z_mB7oZd_BTk2M_FvH3Ba_NNWw0L0h7KAvgTWrk9pTo6BsMwHVaPn7g/exec';

const contactForm =
  document.getElementById('contactForm');

if (contactForm) {

  let contactSubmitting = false;

  const contactSubmitButton =
    contactForm.querySelector(
      'button[type="submit"]'
    );


  // Hidden iframe create
  let contactSubmitFrame =
    document.getElementById(
      'contactSubmitFrame'
    );


  if (!contactSubmitFrame) {

    contactSubmitFrame =
      document.createElement('iframe');

    contactSubmitFrame.id =
      'contactSubmitFrame';

    contactSubmitFrame.name =
      'contactSubmitFrame';

    contactSubmitFrame.style.display =
      'none';

    contactSubmitFrame.setAttribute(
      'aria-hidden',
      'true'
    );

    contactForm.insertAdjacentElement(
      'afterend',
      contactSubmitFrame
    );
  }


  // Form settings
  contactForm.method = 'POST';

  contactForm.target =
    'contactSubmitFrame';


  // ============================================
  // FORM SUBMIT
  // ============================================

  contactForm.addEventListener(
    'submit',
    function (e) {

      let isValid = true;


      const requiredFields =
        this.querySelectorAll(
          '[required]'
        );


      // Required fields validation
      requiredFields.forEach(
        field => {

          clearError(field);


          if (
            !String(
              field.value || ''
            ).trim()
          ) {

            showError(
              field,
              'This field is required'
            );

            isValid = false;
          }


          // Email validation
          else if (
            field.type === 'email' &&
            !isValidEmail(
              field.value
            )
          ) {

            showError(
              field,
              'Please enter a valid email'
            );

            isValid = false;
          }


          // Message length validation
          else if (
            field.id === 'message' &&
            field.value
              .trim()
              .length < 20
          ) {

            showError(
              field,
              'Message must be at least 20 characters'
            );

            isValid = false;
          }
        }
      );


      // ============================================
      // PHONE VALIDATION
      // ============================================

      const phoneField =
        this.querySelector(
          '#phone'
        );


      if (
        phoneField &&
        phoneField.value.trim() &&
        !isValidPhone(
          phoneField.value
        )
      ) {

        showError(
          phoneField,
          'Please enter a valid phone number'
        );

        isValid = false;
      }


      // ============================================
      // VALIDATION FAILED
      // ============================================

      if (!isValid) {

        e.preventDefault();


        showToast(
          'Please check the contact form and try again.',
          'error'
        );


        return;
      }


      // ============================================
      // CHECK APPS SCRIPT URL
      // ============================================

      if (
        !CONTACT_APPS_SCRIPT_URL ||
        CONTACT_APPS_SCRIPT_URL.includes(
          'PASTE_YOUR'
        )
      ) {

        e.preventDefault();


        showToast(
          'Contact form email service is not configured yet.',
          'error'
        );


        console.error(
          'Set CONTACT_APPS_SCRIPT_URL in script.js'
        );


        return;
      }


      // ============================================
      // SET GOOGLE APPS SCRIPT URL
      // ============================================

      contactForm.action =
        CONTACT_APPS_SCRIPT_URL;


      contactSubmitting =
        true;


      // Button loading state
      if (
        contactSubmitButton
      ) {

        contactSubmitButton.disabled =
          true;


        contactSubmitButton.textContent =
          'Sending...';
      }


      // IMPORTANT:
      // ഇവിടെ e.preventDefault() ഇടരുത്.
      // Form Google Apps Script-ലേക്ക് submit ചെയ്യും.
    }
  );


  // ============================================
  // SUBMISSION SUCCESS
  // ============================================

  contactSubmitFrame.addEventListener(
    'load',
    function () {

      if (
        !contactSubmitting
      ) {

        return;
      }


      contactSubmitting =
        false;


      // Reset form
      contactForm.reset();


      // Remove old errors
      contactForm
        .querySelectorAll(
          '.error'
        )
        .forEach(
          field => {

            clearError(
              field
            );
          }
        );


      // Restore button
      if (
        contactSubmitButton
      ) {

        contactSubmitButton.disabled =
          false;


        contactSubmitButton.textContent =
          'Send Message';
      }


      // Success message
      showToast(
        'Thank you! Your message has been sent successfully.',
        'success'
      );
    }
  );
}