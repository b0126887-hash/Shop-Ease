
// Show and Hide Password

function showPassword(id, button) {

    let password = document.getElementById(id);

    if (password.type === "password") {
        password.type = "text";
        button.innerHTML = "Hide";
    }
    else {
        password.type = "password";
        button.innerHTML = "Show";
    }

}


// Register Form

let form = document.getElementById("registerForm");
let message = document.getElementById("message");

form.onsubmit = function(event) {

    event.preventDefault();

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match!";
        return;
    }

    message.style.color = "#059669";
    message.innerHTML = "Registration completed successfully!";

};
