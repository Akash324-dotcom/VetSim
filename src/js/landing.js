/*
Registration code validates the email, password, and confirm password fields.
Displays error messages for failed validations or redirects to the login page if all validations pass.
*/
function Registration() {
  const email = document.getElementById("i-email").value;
  const password = document.getElementById("i-passwd").value;
  const confirmPassword = document.getElementById("i-cpasswd").value;

  const isEmailValid = validateEmail(email);
  const isPasswordValid = validatePassword(password);
  const isConfirmPasswordValid = validateConfirmPassword(
    password,
    confirmPassword,
  );

  const errorMsgElement = document.getElementById("register-error-msg");
  errorMsgElement.style.display = "none";

  if (!isEmailValid) {
    displayError(
      "Invalid Email Domain. The website can only be accessed by students from Dalhousie University.",
    );
  } else if (!isPasswordValid) {
    displayError(
      "Invalid Password Format. Password must be 8-16 characters long, with at least one uppercase letter, one lowercase letter, one number, and one special character.",
    );
  } else if (!isConfirmPasswordValid) {
    displayError("Passwords do not match!");
  } else {
    // Placeholder for successful registration logic.
    redirectToLoginForm();
  }
}

// Utility function to display an error message.
function displayError(message) {
  const errorMsgElement = document.getElementById("register-error-msg");
  errorMsgElement.style.display = "block";
  errorMsgElement.innerText = message;
  errorMsgElement.style.color = "red";
}

// Email validation using regex.
function validateEmail(email) {
  const regex = /^[A-Za-z0-9._%+-]+@dal\.ca$/;
  return regex.test(email);
}

// Password validation using regex.
function validatePassword(password) {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
  return regex.test(password);
}

// Checks if the password and confirm password fields match.
function validateConfirmPassword(password, confirmPassword) {
  return password === confirmPassword;
}

// Redirects the user to the login form.
function redirectToLoginForm() {
  document.getElementById("register-error-msg").style.display = "none";
  document.getElementById("login-error-msg").style.display = "none";
  document.getElementById("registration-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

// Placeholder functions for future implementation.
function ResetPasswd() {
  // To be implemented
}

// Initialize form visibility.
document.getElementById("registration-form").style.display = "none";
document.getElementById("reset-passwd-form").style.display = "none";
document.getElementById("login-btn").style.display = "none";

// Event listener for login button to switch forms.
document.getElementById("login-btn").onclick = () => switchToForm("login");
document.getElementById("register-btn").onclick = () =>
  switchToForm("register");
document.getElementById("forget-passwd").onclick = () =>
  switchToForm("reset-passwd");
document.getElementById("switch-to-login").onclick = () =>
  switchToForm("login");

// Utility function to handle form switching.
function switchToForm(formType) {
  document.getElementById("login-error-msg").style.display = "none";
  document.getElementById("register-error-msg").style.display = "none";
  document.getElementById("registration-form").style.display =
    formType === "register" ? "block" : "none";
  document.getElementById("login-form").style.display =
    formType === "login" ? "block" : "none";
  document.getElementById("reset-passwd-form").style.display =
    formType === "reset-passwd" ? "block" : "none";
  document.getElementById("login-btn").style.display =
    formType === "register" ? "inline" : "none";
  document.getElementById("register-btn").style.display =
    formType === "register" ? "none" : "inline";
}
