// Basic front-end admin login for the class project.
// These credentials are visible in the JavaScript source and are not secure for a live website.
var ADMIN_USERNAME = "admin";
var ADMIN_PASSWORD = "sinekultura2026";

document.getElementById("adminLoginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var username = document.getElementById("adminUsername").value.trim();
    var password = document.getElementById("adminPassword").value;
    var message = document.getElementById("loginMessage");

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem("sinekulturaAdminLoggedIn", "yes");
        window.location.href = "admin.html";
    } else {
        message.textContent = "Incorrect username or password. Please try again.";
    }
});
