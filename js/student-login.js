const APPS_SCRIPT_URL =
 "https://script.google.com/macros/s/AKfycbzumes-bTW6vfmMDdP2KrQSe2-3WErmUs7A6fuan7HRWnGYPDLmZyIZ6p0rp68RGd7s/exec";


const loginForm =
  document.getElementById(
    "studentLoginForm"
  );

const loginButton =
  document.getElementById(
    "studentLoginButton"
  );

const loginMessage =
  document.getElementById(
    "loginMessage"
  );


if (loginForm) {

  loginForm.addEventListener(
    "submit",
    async function (event) {

      event.preventDefault();


      const applicationNo =
        document
          .getElementById(
            "applicationNo"
          )
          .value
          .trim();


      const dob =
        document
          .getElementById(
            "loginDob"
          )
          .value;


      if (
        !applicationNo ||
        !dob
      ) {

        showLoginMessage(
          "Please enter Application Number and Date of Birth.",
          "error"
        );

        return;
      }


      loginButton.disabled =
        true;

      loginButton.textContent =
        "Checking...";


      showLoginMessage(
        "Checking your application...",
        "info"
      );


      try {

        const formData =
          new URLSearchParams();


        formData.append(
          "action",
          "login"
        );

        formData.append(
          "applicationNo",
          applicationNo
        );

        formData.append(
          "dob",
          dob
        );


        const response =
          await fetch(
            APPS_SCRIPT_URL,
            {
              method: "POST",

              body: formData
            }
          );


        const responseText =
          await response.text();


        const result =
          JSON.parse(
            responseText
          );


        // =====================
        // LOGIN APPROVED
        // =====================

        if (
          result.success === true &&
          result.status === "Approved"
        ) {

          const studentSession = {

            loggedIn: true,

            applicationNo:
              result.applicationNo,

            fullName:
              result.fullName,

            phone:
              result.phone,

            status:
              result.status,

            approvedAt:
              result.approvedAt,

            loginAt:
              Date.now()
          };


          sessionStorage.setItem(
            "eduvalleyStudentSession",
            JSON.stringify(
              studentSession
            )
          );


          showLoginMessage(
            "Login successful. Opening portal...",
            "success"
          );


          setTimeout(
            function () {

              window.location.href =
                "student-dashboard.html";

            },
            500
          );


          return;
        }


        // =====================
        // PENDING / REJECTED
        // =====================

        showLoginMessage(
          result.message ||
          "Login not available.",
          "error"
        );


      } catch (error) {

        console.error(
          "Student login error:",
          error
        );


        showLoginMessage(
          "Unable to login. Please try again.",
          "error"
        );

      } finally {

        loginButton.disabled =
          false;

        loginButton.textContent =
          "Login to Portal";
      }
    }
  );
}


function showLoginMessage(
  message,
  type
) {

  if (!loginMessage) {
    return;
  }


  loginMessage.textContent =
    message;


  loginMessage.className =
    "login-message " +
    (type || "");
}