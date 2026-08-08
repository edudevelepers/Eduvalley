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


  // ============================================
  // CREATE HIDDEN IFRAME
  // ============================================

  let contactSubmitFrame =
    document.getElementById(
      'contactSubmitFrame'
    );


  if (!contactSubmitFrame) {

    contactSubmitFrame =
      document.createElement(
        'iframe'
      );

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


  // ============================================
  // CREATE SUCCESS MESSAGE BOX
  // ============================================

  let contactMessageBox =
    document.getElementById(
      'contactMessageBox'
    );


  if (!contactMessageBox) {

    contactMessageBox =
      document.createElement(
        'div'
      );

    contactMessageBox.id =
      'contactMessageBox';

    contactMessageBox.style.display =
      'none';

    contactMessageBox.style.marginTop =
      '20px';

    contactMessageBox.style.padding =
      '16px 20px';

    contactMessageBox.style.borderRadius =
      '12px';

    contactMessageBox.style.textAlign =
      'center';

    contactMessageBox.style.fontWeight =
      '600';


    contactForm.insertAdjacentElement(
      'afterend',
      contactMessageBox
    );
  }


  // ============================================
  // FORM SETTINGS
  // ============================================

  contactForm.method =
    'POST';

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
        contactForm.querySelectorAll(
          '[required]'
        );


      // ============================================
      // VALIDATION
      // ============================================

      requiredFields.forEach(
        field => {

          clearError(field);

          const value =
            String(
              field.value || ''
            ).trim();


          if (!value) {

            showError(
              field,
              'This field is required'
            );

            isValid = false;
          }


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


          else if (
            field.id === 'message' &&
            value.length < 20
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
        document.getElementById(
          'phone'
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

        return;
      }


      // ============================================
      // START SUBMISSION
      // ============================================

      contactForm.action =
        CONTACT_APPS_SCRIPT_URL;


      contactSubmitting =
        true;


      // Hide previous message
      contactMessageBox.style.display =
        'none';


      // Button loading state
      if (contactSubmitButton) {

        contactSubmitButton.disabled =
          true;

        contactSubmitButton.textContent =
          'Sending...';
      }


      // IMPORTANT:
      // ഇവിടെ e.preventDefault() കൊടുക്കരുത്.
    }
  );


  // ============================================
  // SUBMISSION COMPLETE
  // ============================================

  contactSubmitFrame.addEventListener(
    'load',
    function () {

      if (!contactSubmitting) {
        return;
      }


      contactSubmitting =
        false;


      // ============================================
      // CLEAR FORM
      // ============================================

      contactForm.reset();


      // Clear error classes
      contactForm
        .querySelectorAll(
          '.error'
        )
        .forEach(
          field => {

            clearError(field);
          }
        );


      // Hide error messages
      contactForm
        .querySelectorAll(
          '.form-error'
        )
        .forEach(
          error => {

            error.style.display =
              'none';
          }
        );


      // ============================================
      // BUTTON SUCCESS STATE
      // ============================================

      if (contactSubmitButton) {

        contactSubmitButton.disabled =
          true;

        contactSubmitButton.textContent =
          'Message Sent ✓';
      }


      // ============================================
      // SHOW SUCCESS MESSAGE
      // ============================================

      contactMessageBox.innerHTML = `
        <strong>
          Message Sent Successfully ✓
        </strong>
        <br>
        <span style="
          font-size:14px;
          font-weight:400;
        ">
          Thank you for contacting EDU VALLEY.
          Our team will get back to you soon.
        </span>
      `;


      contactMessageBox.style.background =
        '#eaf8ef';

      contactMessageBox.style.border =
        '1px solid #b7e4c7';

      contactMessageBox.style.color =
        '#176b38';

      contactMessageBox.style.display =
        'block';


      // Scroll success into view
      contactMessageBox.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });


      // ============================================
      // RESTORE BUTTON AFTER 3 SECONDS
      // ============================================

      setTimeout(
        function () {

          if (contactSubmitButton) {

            contactSubmitButton.disabled =
              false;

            contactSubmitButton.textContent =
              'Send Message';
          }

        },
        3000
      );


      // ============================================
      // HIDE SUCCESS AFTER 6 SECONDS
      // ============================================

      setTimeout(
        function () {

          contactMessageBox.style.display =
            'none';

        },
        6000
      );
    }
  );
}