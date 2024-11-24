<script setup>
import { ref } from 'vue'
import Login from './components/Login.vue'
import Signup from './components/Signup.vue'
import WeatherView from './views/WeatherView.vue'

const showLoginModal = ref(false)
const showSignupModal = ref(false)

const city = ref('') // Contient la valeur saisie dans le champ
const selectedCity = ref('') // La ville à afficher dans WeatherView
const showWeather = ref(false)

const getWeather = () => {
  if (city.value) {
    selectedCity.value = city.value // Mise à jour de la ville sélectionnée
    showWeather.value = true
  }
}

const closeModal = () => {
  showLoginModal.value = false
  showSignupModal.value = false
}
</script>

<template>
  <div>
    <div class="top-right-links">
      <button @click="showLoginModal = true" class="link">Log In</button>
      <button @click="showSignupModal = true" class="link">Sign Up</button>
    </div>

    <Login v-if="showLoginModal" @close="closeModal" />
    <Signup v-if="showSignupModal" @close="closeModal" />

    <div class="weather-header">
      <h1 class="weather-title">🌤️ Weather Stream</h1>
      <div class="search-bar">
        <input v-model="city" type="text" class="search-input" placeholder="Enter a city..." />
        <button class="get-weather" @click="getWeather">Get Weather</button>
      </div>
    </div>

    <div v-if="showWeather">
      <WeatherView :city="selectedCity" />
    </div>
  </div>
</template>

<style scoped>
/* Liens en haut à droite */
.top-right-links {
  position: absolute;
  top: 10px;
  right: 20px;
  display: flex;
  gap: 10px;
}

.link {
  text-decoration: none;
  color: #007bff;
  font-weight: bold;
}

.link:hover {
  color: #0056b3;
  text-decoration: underline;
}

/* Titre principal et champ de recherche */
.weather-header {
  text-align: center;
  margin-top: 50px; /* Espace réduit en haut pour rapprocher les éléments */
}

.weather-title {
  font-size: 2.5rem;
  color: #333;
}

/* Recherche et bouton Get Weather */
.search-bar {
  margin-top: 10px;
}

.search-input {
  padding: 10px;
  width: 300px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.get-weather {
  padding: 10px;
  margin-left: 5px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.get-weather:hover {
  background-color: #0056b3;
}

/* Contenu principal */
.content {
  padding: 20px;
  text-align: center;
  background-color: #f4f4f9; /* Fond clair pour la section météo */
  min-height: 100vh; /* Remplit toute la hauteur de la page */
  display: flex;
  justify-content: center;
  align-items: flex-start; /* Aligner les éléments en haut */
}

.weather-info {
  margin-top: 20px;
  background-color: #333;
  color: white;
  padding: 20px;
  border-radius: 10px;
  max-width: 400px;
  margin: 0 auto;
}

.weather-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.weather-stats {
  text-align: right;
}

/* Modale styles */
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
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 300px;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: red;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
