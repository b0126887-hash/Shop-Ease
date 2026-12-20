var recentOrders = [
  { id: "#ORD-1042", customer: "Ayesha Khan", total: 21498, payment: "Verified", status: "Processing" },
  { id: "#ORD-1041", customer: "Hamza Ali",   total: 6499,  payment: "Verified", status: "Shipped" },
  { id: "#ORD-1040", customer: "Sana Malik",  total: 12499, payment: "Pending",  status: "Pending" },
  { id: "#ORD-1039", customer: "Bilal Ahmed", total: 4799,  payment: "Verified", status: "Delivered" },
  { id: "#ORD-1038", customer: "Fatima Noor", total: 8999,  payment: "Failed",   status: "Cancelled" }
];

var statusCounts = [
  { name: "Delivered",  count: 612 },
  { name: "Shipped",    count: 148 },
  { name: "Pending",    count: 120 },
  { name: "Processing", count: 96 },
  { name: "Cancelled",  count: 66 }
];

var riskyCustomers = [
  { name: "Fatima Noor", delivered: 1, cancelled: 1, refused: 2, risk: "High" },
  { name: "Sana Malik",  delivered: 3, cancelled: 1, refused: 1, risk: "Medium" },
  { name: "Ali Raza",    delivered: 5, cancelled: 1, refused: 0, risk: "Low" },
  { name: "Hamza Ali",   delivered: 8, cancelled: 0, refused: 0, risk: "Low" },
  { name: "Zara Sheikh", delivered: 6, cancelled: 0, refused: 0, risk: "Low" }
];

// ---------- helper: make an element with text ----------
function make(tag, className, text) {
  var element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== "") element.textContent = text;
  return element;
}

function badge(prefix, value) {
  var cell = make("td");
  cell.appendChild(make("span", "db-badge " + prefix + value, value));
  return cell;
}

// ---------- 1) Recent orders ----------
function showRecentOrders() {
  var body = document.getElementById("recent-body");

  recentOrders.forEach(function (o) {
    var row = make("tr");
    row.appendChild(make("td", "db-order-id", o.id));
    row.appendChild(make("td", "", o.customer));
    row.appendChild(make("td", "db-bold", "Rs. " + o.total.toLocaleString("en-US")));
    row.appendChild(badge("db-pay-", o.payment));
    row.appendChild(badge("db-st-", o.status));
    body.appendChild(row);
  });
}

// ---------- 2) Orders by status (bars) ----------
function showStatusBars() {
  var box = document.getElementById("status-list");

  // the biggest number gets a full bar, the others are smaller
  var biggest = 0;
  statusCounts.forEach(function (s) {
    if (s.count > biggest) biggest = s.count;
  });

  statusCounts.forEach(function (s) {
    var row = make("div", "db-status-row");
    row.appendChild(make("span", "name", s.name));

    var bar = make("div", "db-bar");
    var fill = make("div");
    fill.style.width = Math.round((s.count / biggest) * 100) + "%";
    bar.appendChild(fill);
    row.appendChild(bar);

    row.appendChild(make("span", "count", String(s.count)));
    box.appendChild(row);
  });
}

// ---------- 3) Customer risk ----------
function showRiskyCustomers() {
  var body = document.getElementById("risk-body");

  riskyCustomers.forEach(function (c) {
    var row = make("tr");
    row.appendChild(make("td", "db-bold", c.name));
    row.appendChild(make("td", "", String(c.delivered)));
    row.appendChild(make("td", "", String(c.cancelled)));
    row.appendChild(make("td", "", String(c.refused)));
    row.appendChild(badge("db-risk-", c.risk));
    body.appendChild(row);
  });
}

showRecentOrders();
showStatusBars();
showRiskyCustomers();