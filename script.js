function showSignup() {
  document.getElementById("signupForm").style.display = "flex";
  document.getElementById("loginForm").style.display = "none";

  document.getElementById("signupTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
}

function showLogin() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "flex";

  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");
}

function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}
function loginUser(event) {
  event.preventDefault(); // stop page refresh

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (email && password) {
    // redirect to Angular app
    window.location.href = "http://localhost:4200";
  } else {
    alert("Please enter email and password");
  }
}