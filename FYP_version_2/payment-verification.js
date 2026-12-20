
// Get Timer and Message
const timer = document.getElementById("timer");
const message = document.getElementById("message");
const button = document.getElementById("checkPayment");

// Set Time to 5 Minutes
var timeLeft = 30;

// Countdown Timer
const countdown = setInterval(function() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timer.innerHTML =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 0) {

        clearInterval(countdown);
        message.innerHTML = "Payment time expired.";
        button.disabled = true;
        return;
    }

    timeLeft--;

}, 1000);


// Payment Button
button.onclick = async function() {
 alert("Pay button is working!");
    button.disabled = true;
    message.innerHTML = "Creating payment session...";

    try {

        const response = await fetch(
            "http://localhost:3000/create-payment",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        // Open Safepay Checkout
        window.location.href = data.url;

    }
    catch (error) {

        message.innerHTML = "Payment could not be started.";
        button.disabled = false;
        console.log(error);

    }

};

