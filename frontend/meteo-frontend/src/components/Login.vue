<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <h2>Login</h2>
      <!-- Feedback message -->
      <p v-if="feedbackMessage" class="feedback" :class="{ error: isError }">
        {{ feedbackMessage }}
      </p>
      <!-- Login Form -->
      <form @submit.prevent="handleLogin">
        <input
          type="text"
          v-model="username"
          placeholder="Username"
          :class="{ 'input-error': isError }"
        />
        <input
          type="password"
          v-model="password"
          placeholder="Password"
          :class="{ 'input-error': isError }"
        />
        <button type="submit">Log In</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from "vue";
import { useAuth } from "./useAuth.js";

const { login } = useAuth();

const username = ref("");
const password = ref("");
const feedbackMessage = ref(""); // To display success or error messages
const isError = ref(false); // To style errors

// Emit event to close modal
const emit = defineEmits();
const closeModal = () => {
  emit("close");
};

// Handle login
const handleLogin = async () => {
  if (!username.value || !password.value) {
    feedbackMessage.value = "Please fill in both fields.";
    isError.value = true;
    return;
  }

  try {
    // Call backend for login
    const response = await fetch("/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      // Store token in localStorage
      localStorage.setItem("token", data.token);

      // Update UI for success
      feedbackMessage.value = `Welcome, ${username.value}!`;
      isError.value = false;

      // Login logic and close modal
      login(data);
      closeModal();
    } else {
      const errorData = await response.json();
      feedbackMessage.value = errorData.message || "Invalid credentials.";
      isError.value = true;
    }
  } catch (error) {
    console.error("Login error:", error);
    feedbackMessage.value = "An unexpected error occurred. Please try again.";
    isError.value = true;
  }
};
</script>

<style scoped>
/* Modal styles remain unchanged */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 350px;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.5rem; /* Ensure the font is large enough */
  color: #333; /* Set a visible color */
}

/* Feedback message */
.feedback {
  margin-bottom: 15px;
  text-align: center;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
}

.feedback.error {
  color: #d9534f;
  background-color: #f2dede;
  border: 1px solid #ebccd1;
}

.feedback.success {
  color: #3c763d;
  background-color: #dff0d8;
  border: 1px solid #d6e9c6;
}

/* Input styles */
input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.input-error {
  border-color: #d9534f;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #0056b3;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

</style>
