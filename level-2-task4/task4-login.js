function showLogin() {
  const user = localStorage.getItem("username");

  if (user === null) {
    document.getElementById("message").innerText =
      "Please register first, then login.";
    return;
  }

  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("message").innerText = "";
}

function showRegister() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
  document.getElementById("message").innerText = "";
}

function register() {
  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (username === "" || password === "") {
    document.getElementById("message").innerText =
      "Please fill all fields.";
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  document.getElementById("message").innerText =
    "Registration successful! Now please login.";

  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

function login() {
  const loginUser = document.getElementById("loginUser").value.trim();
  const loginPass = document.getElementById("loginPass").value.trim();

  const storedUser = localStorage.getItem("username");
  const storedPass = localStorage.getItem("password");

  if (storedUser === null || storedPass === null) {
    document.getElementById("message").innerText =
      "You are not registered. Please register first.";
    return;
  }

  if (loginUser === storedUser && loginPass === storedPass) {
    window.location.href = "secure.html";
  } else {
    document.getElementById("message").innerText =
      "Invalid username or password.";
  }
}