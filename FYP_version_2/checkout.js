// Get Cart and Products
var cart = JSON.parse(localStorage.getItem("cart")) || {};

var subtotal = 0;
var html = "";

// Show Products
for (var id in cart) {

    var p = products[id];
    var qty = cart[id];

    var price = p.price * qty;

    subtotal = subtotal + price;

    html += `
        <p><strong>${p.name}</strong></p>
        <p>Price: Rs. ${p.price}</p>
        <p>Quantity: ${qty}</p>
        <p>Subtotal: Rs. ${price}</p>
        <hr>
    `;
}

// Show Order Details
document.getElementById("productDetails").innerHTML = html;

var total = subtotal + 300;

document.getElementById("productPrice").textContent = "Rs. " + subtotal;
document.getElementById("totalAmount").textContent = "Rs. " + total;
document.getElementById("remainingCOD").textContent = "Rs. " + subtotal;


// Checkout Form
const form = document.getElementById("checkoutForm");

form.onsubmit = function(event) {

    event.preventDefault();

    const customer = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        postal: document.getElementById("postal").value
    };

    localStorage.setItem("customerDetails", JSON.stringify(customer));

    window.location.href = "payment-verification.html";
};