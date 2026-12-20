var orders = [
  { id: "#ORD-1042", customer: "Ayesha Khan",  date: "28 Oct 2026", total: 21498, payment: "Verified", status: "Processing" },
  { id: "#ORD-1041", customer: "Hamza Ali",    date: "27 Oct 2026", total: 6499,  payment: "Verified", status: "Shipped" },
  { id: "#ORD-1040", customer: "Sana Malik",   date: "27 Oct 2026", total: 12499, payment: "Pending",  status: "Pending" },
  { id: "#ORD-1039", customer: "Bilal Ahmed",  date: "26 Oct 2026", total: 4799,  payment: "Verified", status: "Delivered" },
  { id: "#ORD-1038", customer: "Fatima Noor",  date: "26 Oct 2026", total: 8999,  payment: "Failed",   status: "Cancelled" },
  { id: "#ORD-1037", customer: "Usman Tariq",  date: "25 Oct 2026", total: 2999,  payment: "Verified", status: "Delivered" },
  { id: "#ORD-1036", customer: "Zara Sheikh",  date: "25 Oct 2026", total: 5999,  payment: "Verified", status: "Shipped" },
  { id: "#ORD-1035", customer: "Ali Raza",     date: "24 Oct 2026", total: 21498, payment: "Verified", status: "Delivered" },
  { id: "#ORD-1034", customer: "Maryam Iqbal", date: "24 Oct 2026", total: 6499,  payment: "COD",      status: "Pending" }
];

var statusList = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

// what the admin has chosen to see
var filter = "All";
var searchText = "";

var tbody = document.getElementById("orders-body");

// ---------- helpers ----------
function make(tag, className, text) {
  var element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function formatTotal(amount) {
  return "Rs. " + amount.toLocaleString("en-US");
}

function findOrder(id) {
  return orders.filter(function (o) { return o.id === id; })[0];
}

// ---------- which orders to show ----------
function getVisibleOrders() {
  return orders.filter(function (o) {
    var okFilter = true;
    if (filter === "Paid")    okFilter = o.payment === "Verified";
    if (filter === "Pending") okFilter = o.payment === "Pending";
    if (filter === "Failed")  okFilter = o.payment === "Failed";

    var all = (o.id + " " + o.customer).toLowerCase();
    var okSearch = all.indexOf(searchText.toLowerCase()) !== -1;
    return okFilter && okSearch;
  });
}

// ---------- draw the table ----------
function showOrders() {
  tbody.innerHTML = "";
  var list = getVisibleOrders();

  if (list.length === 0) {
    var emptyRow = make("tr");
    var cell = make("td", "od-empty", "No orders found");
    cell.colSpan = 7;
    emptyRow.appendChild(cell);
    tbody.appendChild(emptyRow);
    return;
  }

  list.forEach(function (o) {
    var row = make("tr");

    row.appendChild(make("td", "od-order-id", o.id));
    row.appendChild(make("td", "", o.customer));
    row.appendChild(make("td", "", o.date));
    row.appendChild(make("td", "od-total", formatTotal(o.total)));

    var payCell = make("td");
    payCell.appendChild(make("span", "od-badge od-pay-" + o.payment, o.payment));
    row.appendChild(payCell);

    var statusCell = make("td");
    statusCell.appendChild(make("span", "od-badge od-st-" + o.status, o.status));
    row.appendChild(statusCell);

    var actionCell = make("td");
    var actions = make("div", "od-actions");

    var viewBtn = make("button", "od-view", "View");
    viewBtn.addEventListener("click", function () { openView(o.id); });

    var updateBtn = make("button", "od-update", "Update");
    updateBtn.addEventListener("click", function () { openUpdate(o.id); });

    actions.appendChild(viewBtn);
    actions.appendChild(updateBtn);
    actionCell.appendChild(actions);
    row.appendChild(actionCell);

    tbody.appendChild(row);
  });
}

// ---------- popup ----------
var modal = document.getElementById("modal");
var modalTitle = document.getElementById("modal-title");
var modalBody = document.getElementById("modal-body");
var modalButtons = document.getElementById("modal-buttons");

function openModal(title) {
  modalTitle.textContent = title;
  modalBody.innerHTML = "";
  modalButtons.innerHTML = "";
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function addRow(label, value) {
  var row = make("div", "od-modal-row");
  row.appendChild(make("span", "", label));
  row.appendChild(make("b", "", value));
  modalBody.appendChild(row);
}

function addButton(text, className, onClick) {
  var button = make("button", className, text);
  button.addEventListener("click", onClick);
  modalButtons.appendChild(button);
}

// View: only shows the details
function openView(id) {
  var o = findOrder(id);
  openModal("Order " + o.id);
  addRow("Customer", o.customer);
  addRow("Date", o.date);
  addRow("Total", formatTotal(o.total));
  addRow("Payment (Safepay)", o.payment);
  addRow("Status", o.status);
  addButton("Close", "od-view", closeModal);
}

// Update: the admin changes the order status
function openUpdate(id) {
  var o = findOrder(id);
  openModal("Update " + o.id);

  var select = make("select");
  select.id = "new-status";
  statusList.forEach(function (name) {
    var option = make("option", "", name);
    option.value = name;
    if (name === o.status) option.selected = true;
    select.appendChild(option);
  });
  modalBody.appendChild(make("small", "", "Order status"));
  modalBody.appendChild(select);

  addButton("Cancel", "od-view", closeModal);
  addButton("Save", "od-update", function () {
    o.status = select.value;
    closeModal();
    showOrders();
  });
}

// click outside the popup closes it
modal.addEventListener("click", function (event) {
  if (event.target === modal) closeModal();
});

// ---------- filter buttons and search ----------
var pills = document.querySelectorAll(".od-pill");

pills.forEach(function (pill) {
  pill.addEventListener("click", function () {
    pills.forEach(function (p) { p.classList.remove("active"); });
    pill.classList.add("active");
    filter = pill.getAttribute("data-filter");
    showOrders();
  });
});

document.getElementById("search").addEventListener("input", function (event) {
  searchText = event.target.value;
  showOrders();
});

// ---------- Export CSV ----------
function makeCsv(list) {
  var lines = ["Order ID,Customer,Date,Total,Payment,Status"];
  list.forEach(function (o) {
    lines.push([o.id, o.customer, o.date, o.total, o.payment, o.status].join(","));
  });
  return lines.join("\n");
}

document.getElementById("export-btn").addEventListener("click", function () {
  var blob = new Blob([makeCsv(getVisibleOrders())], { type: "text/csv" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "orders.csv";
  link.click();
});

showOrders();