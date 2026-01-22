const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

function validateEmail() {
  const email = emailInput.value;

  if (email.length > 3 && email.includes("@") && email.includes(".")) {
    emailError.style.display = "none";
    return true;
  } else {
    emailError.style.display = "block";
    return false;
  }
}

function validatePassword() {
  const password = passwordInput.value;

  if (password.length > 8) {
    passwordError.style.display = "none";
    return true;
  } else {
    passwordError.style.display = "block";
    return false;
  }
}

// On typing
emailInput.addEventListener("input", checkAll);
passwordInput.addEventListener("input", checkAll);

function checkAll() {
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isEmailValid && isPasswordValid) {
    successMsg.style.display = "block";
  } else {
    successMsg.style.display = "none";
  }
}

// Submit
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  if (!validateEmail() || !validatePassword()) return;

  const confirmSubmit = confirm("Are you sure you want to submit?");

  if (confirmSubmit) {
    alert("Successful signup!");
  } else {
    emailInput.value = "";
    passwordInput.value = "";
    emailError.style.display = "none";
    passwordError.style.display = "none";
    successMsg.style.display = "none";
  }
});
