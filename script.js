// Redirect if not logged in
if (!localStorage.getItem("user")) {
  window.location.href = "login.html";
}

// Show username
document.getElementById("userName").textContent =
  localStorage.getItem("user");

// Logout
document.getElementById("logout").addEventListener("click", function() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// Sidebar animation
document.getElementById("menuToggle").addEventListener("click", function() {
  document.querySelector(".sidebar").classList.toggle("collapsed");
});
