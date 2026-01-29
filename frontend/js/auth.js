const API_URL = "http://localhost:3000";

function showMessage(elementId, message, type = "error") {
  const msgElement = document.getElementById(elementId);
  msgElement.textContent = message;
  msgElement.className = `message ${type}`;
  setTimeout(() => {
    msgElement.className = "message";
  }, 3000);
}

function toggleRegister() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const subtitle = document.getElementById("subtitle");

  loginForm.style.display = loginForm.style.display === "none" ? "block" : "none";
  registerForm.style.display = registerForm.style.display === "none" ? "block" : "none";
  subtitle.textContent = registerForm.style.display === "none" ? "Login to your account" : "Create a new account";
}

function handleLogin() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const loading = document.getElementById("loading");
  const message = document.getElementById("message");

  if (!email || !password) {
    showMessage("message", "Please fill in all fields", "error");
    return;
  }

  loading.style.display = "block";
  message.className = "message";

  fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(r => {
    if (!r.ok) {
      return r.json().then(data => {
        throw new Error(data.message || "Login failed");
      });
    }
    return r.json();
  })
  .then(data => {
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userEmail", email);
      showMessage("message", "Login successful! Redirecting...", "success");
      setTimeout(() => {
        location.href = "dashboard.html";
      }, 1000);
    } else {
      throw new Error("No token received");
    }
  })
  .catch(err => {
    loading.style.display = "none";
    showMessage("message", err.message || "Login failed", "error");
  });
}

function handleRegister() {
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const passwordConfirm = document.getElementById("regPasswordConfirm").value.trim();
  const loading = document.getElementById("loadingReg");
  const message = document.getElementById("messageReg");

  if (!email || !password || !passwordConfirm) {
    showMessage("messageReg", "Please fill in all fields", "error");
    return;
  }

  if (password !== passwordConfirm) {
    showMessage("messageReg", "Passwords do not match", "error");
    return;
  }

  if (password.length < 6) {
    showMessage("messageReg", "Password must be at least 6 characters", "error");
    return;
  }

  loading.style.display = "block";
  message.className = "message";

  fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(r => {
    if (!r.ok) {
      return r.json().then(data => {
        throw new Error(data.message || "Registration failed");
      });
    }
    return r.json();
  })
  .then(data => {
    loading.style.display = "none";
    showMessage("messageReg", "Registration successful! Please login.", "success");
    setTimeout(() => {
      toggleRegister();
      document.getElementById("email").value = email;
      document.getElementById("password").value = "";
    }, 1500);
  })
  .catch(err => {
    loading.style.display = "none";
    showMessage("messageReg", err.message || "Registration failed", "error");
  });
}

// Allow Enter key to trigger login
document.addEventListener("DOMContentLoaded", function() {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  
  if (emailInput && passwordInput) {
    passwordInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        const loginForm = document.getElementById("loginForm");
        if (loginForm.style.display !== "none") {
          handleLogin();
        }
      }
    });
  }
});
