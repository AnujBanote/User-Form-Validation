"use strict";

const form = document.getElementById("userForm");
const username = document.getElementById("username");
const userError = document.getElementById("Usererror");
const errorMsgEmail = document.getElementById("emailerror");
const numerror = document.getElementById("numerror");
const email = document.getElementById("email");
const number = document.getElementById("number");
const cpasserror = document.getElementById("cpasserror");
const cpass = document.getElementById("cpass");
const passerror = document.getElementById("passerror");
const password = document.getElementById("password");

 
username.addEventListener("input", () => userError.textContent = "");
email.addEventListener("input", () => errorMsgEmail.textContent = "");
number.addEventListener("input", () => numerror.textContent = "");
password.addEventListener("input", () => passerror.textContent = "");
cpass.addEventListener("input", () => cpasserror.textContent = "");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let userValue = username.value.trim();
  let emailValue = email.value.trim();
  let numberValue = number.value.trim();
  let passwordValue = password.value.trim();
  let cpasswordValue = cpass.value.trim();
  let isValid = true;


  // Username Validation
  if (userValue === "") {
    userError.textContent = "Username is required";
    isValid = false;
  } else if (userValue.length < 3) {
    userError.textContent = "Username must have at least 3 characters";
    isValid = false;
  } else if (userValue.length > 20) {
    userError.textContent = "Username should not have more than 20 characters";
    isValid = false;
  }


  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === "") {
    errorMsgEmail.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(emailValue.toLowerCase())) {
    errorMsgEmail.textContent = "Enter a valid Email";
    isValid = false;
  }


  // Number Validation
  const phonePattern = /^[0-9]{10}$/;
  if (numberValue === "") {
    numerror.textContent = "Number is required";
    isValid = false;
  } else if (!phonePattern.test(numberValue)) {
    numerror.textContent = "Only 10 digits are allowed";
    isValid = false;
  }


  // Password Validation
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (passwordValue === "") {
    passerror.textContent = "Password is required";
    isValid = false;
  } else if (!passwordPattern.test(passwordValue)) {
    passerror.textContent =
      "Password must be at least 8 characters, include uppercase, lowercase, number, and special character";
    isValid = false;
  }


  // Confirm Password Validation
  if (cpasswordValue === "") {
    cpasserror.textContent = "Confirm your password";
    isValid = false;
  } else if (cpasswordValue !== passwordValue) {
    cpasserror.textContent = "Passwords do not match";
    isValid = false;
  }
  

  if (isValid) {
    alert("User has been stored");
    form.reset();
  }
});
