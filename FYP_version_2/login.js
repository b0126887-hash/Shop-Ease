// Show and Hide Password
let password = document.getElementById("password");
let toggle = document.getElementById("togglePassword");

toggle.onclick = function() {

    if (password.type === "password") {
        password.type = "text";
        toggle.innerHTML = "Hide";
    }
    else {
        password.type = "password";
        toggle.innerHTML = "Show";
    }

};

// Login Form
let form = document.getElementById("loginForm");
let message = document.getElementById("message");

form.onsubmit = function(event) {

    event.preventDefault();

    message.style.color = "#059669";
    message.innerHTML = "Login button clicked successfully!";

};