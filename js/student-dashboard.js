const SESSION_KEY =
  "eduvalleyStudentSession";


// Session valid for 2 hours
const SESSION_DURATION =
  2 * 60 * 60 * 1000;


function getStudentSession() {

  const sessionData =
    sessionStorage.getItem(
      SESSION_KEY
    );


  if (!sessionData) {

    redirectToLogin();

    return null;
  }


  try {

    const session =
      JSON.parse(
        sessionData
      );


    // Must be logged in
    if (
      session.loggedIn !== true
    ) {

      clearSession();

      return null;
    }


    // Must be APPROVED
    if (
      String(
        session.status
      ).toLowerCase() !==
      "approved"
    ) {

      clearSession();

      return null;
    }


    // Session expiry
    const loginAt =
      Number(
        session.loginAt
      );


    if (
      !loginAt ||
      Date.now() - loginAt >
      SESSION_DURATION
    ) {

      sessionStorage.removeItem(
        SESSION_KEY
      );

      alert(
        "Your session has expired. Please login again."
      );

      redirectToLogin();

      return null;
    }


    return session;


  } catch (error) {

    console.error(
      "Invalid student session:",
      error
    );


    clearSession();

    return null;
  }
}


function loadStudentDashboard() {

  const session =
    getStudentSession();


  if (!session) {
    return;
  }


  setText(
    "studentName",
    session.fullName
  );


  setText(
    "dashboardApplicationNo",
    session.applicationNo
  );


  setText(
    "dashboardStatus",
    session.status
  );


  setText(
    "dashboardPhone",
    session.phone
  );


  setText(
    "dashboardApprovedAt",
    session.approvedAt || "-"
  );
}


function setText(
  id,
  value
) {

  const element =
    document.getElementById(
      id
    );


  if (element) {

    element.textContent =
      value || "-";
  }
}


function clearSession() {

  sessionStorage.removeItem(
    SESSION_KEY
  );


  redirectToLogin();
}


function redirectToLogin() {

  window.location.replace(
    "student-login.html"
  );
}


// ============================
// LOGOUT
// ============================

const logoutButton =
  document.getElementById(
    "studentLogout"
  );


if (logoutButton) {

  logoutButton.addEventListener(
    "click",
    function () {

      sessionStorage.removeItem(
        SESSION_KEY
      );


      window.location.replace(
        "student-login.html"
      );
    }
  );
}


loadStudentDashboard();