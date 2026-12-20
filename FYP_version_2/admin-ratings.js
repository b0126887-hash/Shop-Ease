var reviews = [
  { id: 1, name: "Ayesha Khan",  color: "#2563eb", product: "Wireless Headphones", rating: 5, text: "Great sound quality and very comfortable all day.", status: "Approved" },
  { id: 2, name: "Hamza Ali",    color: "#7c3aed", product: "Running Sneakers",    rating: 4, text: "Good grip and nice fit, delivery was fast.",       status: "Pending" },
  { id: 3, name: "Sana Malik",   color: "#0891b2", product: "Smart Watch X2",      rating: 2, text: "Battery drains quickly, expected better.",         status: "Pending" },
  { id: 4, name: "Bilal Ahmed",  color: "#db2777", product: "Bluetooth Speaker",   rating: 5, text: "Loud and clear, the bass is amazing for price.",   status: "Approved" },
  { id: 5, name: "Fatima Noor",  color: "#ea580c", product: "Leather Backpack",    rating: 1, text: "Contains offensive words (flagged by filter).",    status: "Hidden" },
  { id: 6, name: "Usman Tariq",  color: "#16a34a", product: "Classic Sunglasses",  rating: 4, text: "Stylish frames, the lenses feel solid.",           status: "Approved" },
  { id: 7, name: "Zara Sheikh",  color: "#4f46e5", product: "Leather Backpack",    rating: 5, text: "Perfect size for laptop and daily use.",           status: "Approved" }
];

// what the admin has chosen to see
var statusFilter = "All";
var ratingFilter = "All";
var searchText = "";

var tbody = document.getElementById("reviews-body");

// ---------- helper: make an element with text ----------
function make(tag, className, text) {
  var element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeStars(count) {
  var box = make("span", "rt-row-stars", "");
  for (var i = 1; i <= 5; i++) {
    var star = make("span", i <= count ? "" : "off", "★");
    box.appendChild(star);
  }
  return box;
}

function makeButton(className, symbol, title, onClick) {
  var button = make("button", className, symbol);
  button.title = title;
  button.addEventListener("click", onClick);
  return button;
}

// ---------- which reviews to show ----------
function getVisibleReviews() {
  return reviews.filter(function (r) {
    var okStatus = statusFilter === "All" || r.status === statusFilter;
    var okRating = ratingFilter === "All" || r.rating === Number(ratingFilter);
    var all = (r.name + " " + r.product + " " + r.text).toLowerCase();
    var okSearch = all.indexOf(searchText.toLowerCase()) !== -1;
    return okStatus && okRating && okSearch;
  });
}

// ---------- draw the table ----------
function showReviews() {
  tbody.innerHTML = "";
  var list = getVisibleReviews();

  if (list.length === 0) {
    var row = make("tr");
    var cell = make("td", "rt-empty", "No reviews found");
    cell.colSpan = 6;
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  list.forEach(function (r) {
    var row = make("tr");

    // customer
    var customerCell = make("td");
    var customer = make("div", "rt-customer");
    var avatar = make("span", "rt-avatar", r.name.charAt(0));
    avatar.style.background = r.color;
    customer.appendChild(avatar);
    customer.appendChild(make("span", "", r.name));
    customerCell.appendChild(customer);
    row.appendChild(customerCell);

    // product, rating, review
    row.appendChild(make("td", "", r.product));
    var ratingCell = make("td");
    ratingCell.appendChild(makeStars(r.rating));
    row.appendChild(ratingCell);
    row.appendChild(make("td", "rt-review-text", r.text));

    // status
    var statusCell = make("td");
    statusCell.appendChild(make("span", "rt-badge " + r.status, r.status));
    row.appendChild(statusCell);

    // actions
    var actionCell = make("td");
    var actions = make("div", "rt-actions");
    actions.appendChild(makeButton("approve", "✓", "Approve", function () { changeStatus(r.id, "Approved"); }));
    actions.appendChild(makeButton("hide", "⊘", "Hide", function () { changeStatus(r.id, "Hidden"); }));
    actions.appendChild(makeButton("delete", "✕", "Delete", function () { deleteReview(r.id); }));
    actionCell.appendChild(actions);
    row.appendChild(actionCell);

    tbody.appendChild(row);
  });
}

// ---------- the 3 action buttons ----------
function changeStatus(id, newStatus) {
  reviews.forEach(function (r) {
    if (r.id === id) r.status = newStatus;
  });
  showReviews();
}

function deleteReview(id) {
  if (!confirm("Delete this review?")) return;
  reviews = reviews.filter(function (r) { return r.id !== id; });
  showReviews();
}

// ---------- filters and search ----------
var pills = document.querySelectorAll(".rt-pill");

pills.forEach(function (pill) {
  pill.addEventListener("click", function () {
    pills.forEach(function (p) { p.classList.remove("active"); });
    pill.classList.add("active");
    statusFilter = pill.getAttribute("data-status");
    showReviews();
  });
});

document.getElementById("rating-filter").addEventListener("change", function (event) {
  ratingFilter = event.target.value;
  showReviews();
});

document.getElementById("search").addEventListener("input", function (event) {
  searchText = event.target.value;
  showReviews();
});

showReviews();