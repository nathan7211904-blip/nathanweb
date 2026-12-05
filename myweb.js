

// Get HTML Elements
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");
const rememberMe = document.querySelector(".options input[type='checkbox']");


// Demo Login Credentials
const correctEmail = "nathan@gmail.com";
const correctPassword = "nathanfood";


// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


// Remember Me - Load Saved Email
window.addEventListener("load", function () {

    const savedEmail = localStorage.getItem("savedEmail");

    if (savedEmail) {
        email.value = savedEmail;
        rememberMe.checked = true;
    }

});


// Login Form Submit
loginForm.addEventListener("submit", function (event) {

    // Prevent Page Refresh
    event.preventDefault();

    const enteredEmail = email.value.trim();
    const enteredPassword = password.value;

    // Check Empty Fields
    if (enteredEmail === "" || enteredPassword === "") {

        message.textContent = "Please fill all fields";
        message.style.color = "red";

        return;
    }

    // Check Email and Password
    if (
        enteredEmail === correctEmail &&
        enteredPassword === correctPassword
    ) {

        // Remember Me Functionality
        if (rememberMe.checked) {

            localStorage.setItem("savedEmail", enteredEmail);

        } else {

            localStorage.removeItem("savedEmail");

        }

        // message.textContent = "Login Successful! Welcome to Foodie.";
        message.style.color = "green";

        // Redirect after successful login
        window.location.href = "./login.html";
        // setTimeout(function () {

        //     window.location.href = "file:///D:/NATHAN/login.html";
        //     // window.open('file:///D:/NATHAN/login.html', '_blank', 'noopener,noreferrer');

        // }, 2000);

    } else {

        message.textContent = "Invalid Email or Password!";
        message.style.color = "red";

    }

});










