const API_URL = "http://localhost:3000";
const token = localStorage.getItem("token");
const userEmail = localStorage.getItem("userEmail");

// Check if user is logged in
if (!token) {
  location.href = "index.html";
}

function showMessage(message, type = "error") {
  const msgElement = document.getElementById("message");
  msgElement.textContent = message;
  msgElement.className = `message ${type}`;
  setTimeout(() => {
    msgElement.className = "message";
  }, 3000);
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
  location.href = "index.html";
}

function loadTodos() {
  const loading = document.getElementById("loading");
  const todoList = document.getElementById("todoList");
  const emptyState = document.getElementById("emptyState");

  loading.classList.add("active");

  fetch(`${API_URL}/todos`, {
    headers: { Authorization: token }
  })
  .then(r => {
    if (!r.ok) {
      if (r.status === 401) {
        throw new Error("Session expired");
      }
      throw new Error("Failed to load todos");
    }
    return r.json();
  })
  .then(todos => {
    loading.classList.remove("active");
    todoList.innerHTML = "";

    if (!Array.isArray(todos) || todos.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";

    todos.forEach(todo => {
      const li = document.createElement("li");
      li.className = `todo-item ${todo.completed ? "completed" : ""}`;
      
      li.innerHTML = `
        <span class="todo-title">${escapeHtml(todo.title)}</span>
        <div class="todo-actions">
          <button class="btn-small btn-complete" onclick="toggleTodo(${todo.id}, ${!todo.completed})">
            ${todo.completed ? "Undo" : "Complete"}
          </button>
          <button class="btn-small btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
      `;
      
      todoList.appendChild(li);
    });
  })
  .catch(err => {
    loading.classList.remove("active");
    if (err.message === "Session expired") {
      logout();
    } else {
      showMessage(err.message || "Failed to load todos", "error");
    }
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const title = input.value.trim();

  if (!title) {
    showMessage("Please enter a todo title", "error");
    return;
  }

  const loading = document.getElementById("loading");
  loading.classList.add("active");

  fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ title })
  })
  .then(r => {
    if (!r.ok) {
      throw new Error("Failed to add todo");
    }
    return r.json();
  })
  .then(() => {
    input.value = "";
    showMessage("Todo added successfully!", "success");
    loadTodos();
  })
  .catch(err => {
    loading.classList.remove("active");
    showMessage(err.message || "Failed to add todo", "error");
  });
}

function toggleTodo(id, completed) {
  fetch(`${API_URL}/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ completed })
  })
  .then(r => {
    if (!r.ok) {
      throw new Error("Failed to update todo");
    }
    return r.json();
  })
  .then(() => {
    showMessage(completed ? "Todo marked as complete!" : "Todo marked as incomplete!", "success");
    loadTodos();
  })
  .catch(err => {
    showMessage(err.message || "Failed to update todo", "error");
  });
}

function deleteTodo(id) {
  if (!confirm("Are you sure you want to delete this todo?")) {
    return;
  }

  fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  })
  .then(r => {
    if (!r.ok) {
      throw new Error("Failed to delete todo");
    }
    return r.json();
  })
  .then(() => {
    showMessage("Todo deleted successfully!", "success");
    loadTodos();
  })
  .catch(err => {
    showMessage(err.message || "Failed to delete todo", "error");
  });
}

function loadQuote() {
  fetch(`${API_URL}/public/quote`)
    .then(r => {
      if (!r.ok) {
        throw new Error("Failed to load quote");
      }
      return r.json();
    })
    .then(data => {
      const quoteElement = document.getElementById("quote");
      quoteElement.textContent = data.quote || "Keep going, you're doing great!";
    })
    .catch(() => {
      document.getElementById("quote").textContent = "Keep going, you're doing great! 💪";
    });
}

function handleKeyPress(event) {
  if (event.key === "Enter") {
    addTodo();
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Initialize
document.addEventListener("DOMContentLoaded", function() {
  // Set user email in header
  const userEmailElement = document.getElementById("userEmail");
  if (userEmailElement && userEmail) {
    userEmailElement.textContent = userEmail;
  }

  // Load initial data
  loadTodos();
  loadQuote();

  // Refresh todos every 30 seconds
  setInterval(loadTodos, 30000);
});
