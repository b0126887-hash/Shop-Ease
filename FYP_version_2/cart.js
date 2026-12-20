
var products = {
    airbuds:    { name: "Premium Airbuds", price: 4000,  img: "Airbuds_1.webp" },
    watch:      { name: "Smart Watch",     price: 6000,  img: "Watch_1.webp" },
    usb:        { name: "USB Flash Drive", price: 2000,  img: "Usb_1.png" },
    laptop:     { name: "Lenove Thinkpad", price: 45000, img: "laptop_1.png" },
    iphone:     { name: "iPhone 13",       price: 70000, img: "iphone13_1.png" },
    headphones: { name: "Headphones",      price: 9000,  img: "black_hdphone_1.webp" }
};

/* 2. Cart browser mein aise save hota hai:  { laptop: 2, watch: 1 }
      yani product ki id aur kitni quantity */
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    showCount();
}

function isEmpty() {
    return Object.keys(getCart()).length === 0;
}

/* 3. Product page ka "Add to cart" button yeh chalata hai */
function addToCart(item) {
    var cart = getCart();
    cart[item.id] = (cart[item.id] || 0) + item.qty;   // pehle se ho to aur jod do
    if (cart[item.id] > 10) {
        cart[item.id] = 10;                            // maximum 10
    }
    saveCart(cart);
}

/* 4. Navbar ke cart ka number */
function showCount() {
    var badge = document.getElementById("cart_count");
    if (badge) {
        var cart = getCart();
        var total = 0;
        for (var id in cart) {
            total = total + cart[id];
        }
        badge.textContent = total;
    } else {
        setTimeout(showCount, 100);   // navbar abhi load ho raha hai, thori der baad dobara
    }
}

/* 5. Buttons: + aur - (change 1 ya -1 hota hai), Remove, Clear cart */
function changeQty(id, change) {
    var cart = getCart();
    var newQty = cart[id] + change;
    if (newQty >= 1 && newQty <= 10) {
        cart[id] = newQty;
    }
    saveCart(cart);
    showCart();
}

function removeItem(id) {
    var cart = getCart();
    delete cart[id];
    saveCart(cart);
    showCart();
}

function clearCart() {
    saveCart({});
    showCart();
}


 
function checkout() {

    if (isEmpty()) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

/* 6. cart.html par items aur total dikhana */
function showCart() {
    var box = document.getElementById("card1");
    if (!box) {
        return;                              // yeh cart page nahi hai
    }
    if (isEmpty()) {
        location.replace("emptycart.html");  // cart khali hai
        return;
    }

    var cart = getCart();
    var html = "";
    var subtotal = 0;

    for (var id in cart) {
        var p = products[id];     // is product ka naam, price, picture
        var qty = cart[id];
        subtotal = subtotal + p.price * qty;

        html = html +
            '<div id="sub_card">' +
                '<div id="picture"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
                '<div id="detail">' +
                    '<div id="product"><h3>' + p.name + '</h3></div>' +
                    '<div id="price">' +
                        '<div><strong>Rs. ' + (p.price * qty) + '</strong></div>' +
                        '<div><button id="del" onclick="removeItem(\'' + id + '\')">Remove</button></div>' +
                    '</div>' +
                    '<div id="qty_box">' +
                        '<span>Quantity: </span>' +
                        '<div id="qty">' +
                            '<button id="minus" onclick="changeQty(\'' + id + '\', -1)">-</button>' +
                            '<input id="qty_input" type="number" value="' + qty + '" readonly>' +
                            '<button id="plus" onclick="changeQty(\'' + id + '\', 1)">+</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }
    box.innerHTML = html;

    var delivery = 300;           // delivery charges
    if (subtotal >= 5000) {
        delivery = 0;             // 5000 se upar free
    }

    document.getElementById("p_num").textContent = "Rs. " + subtotal;
    document.getElementById("d_num").textContent = (delivery === 0) ? "Free" : "Rs. " + delivery;
    document.getElementById("t_num").textContent = "Rs. " + (subtotal + delivery);
}

/* 7. Page khulte hi */
showCount();
showCart();

// emptycart.html par ho aur cart mein item ho, to cart.html par bhej do
if (document.getElementById("outer_box") && !isEmpty()) {
    location.replace("emptycart.html");
}