
// Load Navbar
fetch("navbar.html")
.then(function(response) {
    if (!response.ok) {
        throw new Error("Navbar file not found");
    }
    return response.text();
})
.then(function(data) {

    let navbar = document.getElementById("navbar");

    if (navbar) {
        navbar.innerHTML = data;
    }

    // Update Cart Count
    if (typeof showCount === "function") {
        showCount();
    }

})
.catch(function(error) {
    console.log("Navbar loading error:", error);
});

// Toggle Mobile Menu
function toggleMenu() {

    let menu = document.getElementById("section2");

    if (menu) {
        menu.classList.toggle("open");
    }
}
