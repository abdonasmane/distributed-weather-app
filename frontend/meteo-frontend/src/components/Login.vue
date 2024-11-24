<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <h2>Login</h2>
      <!-- Formulaire de connexion -->
      <form @submit.prevent="handleLogin">
        <input type="text" v-model="username" placeholder="Username" />
        <input type="password" v-model="password" placeholder="Password" />
        <button type="submit">Log In</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const username = ref('')
const password = ref('')

// Événements de fermeture de la modale
const emit = defineEmits()
const closeModal = () => {
  emit('close') // Émet l'événement pour fermer la modale
}

// Gestion du formulaire de connexion
const handleLogin = async () => {
  if (!username.value || !password.value) {
    alert('Please fill in both fields.')
    return
  }

  try {
    // Appel au backend pour la connexion
    const response = await fetch('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    })

    if (response.ok) {
      const data = await response.json()
      alert(`Welcome, ${username.value}!`)
      console.log('Login successful:', data)
      closeModal() // Ferme la modale après une connexion réussie
    } else {
      const errorData = await response.json()
      alert(errorData.message || 'An error occurred during login.')
    }
  } catch (error) {
    console.error('Login error:', error)
    alert('An unexpected error occurred. Please try again.')
  }
}
</script>

<style scoped>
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
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 350px;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.5rem;
  color: #333;
}

form {
  width: 100%;
}

input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

input:focus {
  border-color: #0056b3;
  outline: none;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #0056b3;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #00408a;
}

button:focus {
  outline: none;
}

.modal-overlay {
  visibility: visible;
  opacity: 1;
}
</style>
