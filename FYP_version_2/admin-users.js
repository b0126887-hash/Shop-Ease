
// Admin Users Sample Data
let users = [
    {
        id: 1,
        name: "Ali Ahmed",
        email: "ali@gmail.com",
        phone: "03001234567",
        role: "Customer",
        status: "Active"
    },
    {
        id: 2,
        name: "Sara Khan",
        email: "sara@gmail.com",
        phone: "03111234567",
        role: "Customer",
        status: "Active"
    }
];

// Delete User
function deleteUser(id) {

    let confirmDelete = confirm("Are you sure you want to delete this user?");

    if (confirmDelete === false) {
        return;
    }

    users = users.filter(function(user) {
        return user.id !== id;
    });

    displayUsers();

    document.getElementById("message").style.color = "#059669";
    document.getElementById("message").innerHTML =
        "User deleted successfully!";

}

// Display Users
function displayUsers() {

    let table = document.getElementById("usersTable");

    table.innerHTML = "";

    users.forEach(function(user) {

        table.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${user.role}</td>
                <td>
                    <span class="status active-status">
                        ${user.status}
                    </span>
                </td>
                <td>
                    <button class="delete-btn"
                        onclick="deleteUser(${user.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    updateSummary();

}

// Update User Summary
function updateSummary() {

    document.getElementById("totalUsers").innerHTML = users.length;

    document.getElementById("activeUsers").innerHTML =
        users.filter(function(user) {
            return user.status === "Active";
        }).length;

}

// Initial Display
displayUsers();
