<script setup>
import { ref, onMounted } from 'vue'
import Login from './components/Login.vue'
import Signup from './components/Signup.vue'
import WeatherView from './views/WeatherView.vue'
import NotificationColumn from './components/NotificationBar.vue'
import { useAuth } from './components/useAuth'
import Preferences from './components/Preferences.vue'

const showLoginModal = ref(false)
const showSignupModal = ref(false)
const showFavorites = ref(false)
const showNotifications = ref(false)

const city = ref('') // Contient la valeur saisie dans le champ
const selectedCity = ref('') // La ville à afficher dans WeatherView
const showWeather = ref(false)

const { isAuthenticated, login, logout } = useAuth()

const getWeather = () => {
  if (city.value) {
    selectedCity.value = city.value // Mise à jour de la ville sélectionnée
    showWeather.value = true
  }
}

const checkToken = () => {
  const token = localStorage.getItem('token');
  if (token) {
    // Assume token is valid and log the user in
    login({ token });
  }
}

const closeModal = () => {
  showLoginModal.value = false
  showSignupModal.value = false
  showFavorites.value = false
}

const closeFavoritesModal = () => {
  showFavorites.value = false
}

const closeNotifications = () => {
  showNotifications.value = false
}

onMounted(() => {
  checkToken();
});
</script>

<template>
  <div class="app-container">
    <div class="top-right-links">
      <button v-if="isAuthenticated" @click="showNotifications = !showNotifications" class="link">Notifications</button>
      <button v-if="isAuthenticated" @click="showFavorites = true" class="link">Favorite Cities</button>
      <button v-if="isAuthenticated" @click="logout" class="link">Log Out</button>
      <button v-if="!isAuthenticated" @click="showLoginModal = true" class="link">Log In</button>
      <button v-if="!isAuthenticated" @click="showSignupModal = true" class="link">Sign Up</button>
    </div>

    <NotificationColumn v-if="showNotifications" :closeColumn="closeNotifications" />

    <Login v-if="showLoginModal" @close="closeModal" />
    <Signup v-if="showSignupModal" @close="closeModal" />

    <div class="weather-header">
      <h1 class="weather-title">🌤️ Weather Stream</h1>
      <div class="search-bar">
        <input v-model="city" type="text" class="search-input" placeholder="Enter a city..." />
        <button class="get-weather" @click="getWeather">Get Weather</button>
      </div>

      <div v-if="showWeather">
        <WeatherView :city="selectedCity" />
      </div>
    </div>

    <Preferences v-if="isAuthenticated && showFavorites" :closeModal="closeFavoritesModal" :showFavorites="showFavorites" />  
  </div>
</template>

<style scoped>
/* Full-screen background with gradient */
.app-container {
  position: fixed; /* Ensures the container covers the entire screen */
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('meteo.jpg') no-repeat center center fixed; /* Path to the image in the public directory */
  background-size: cover; /* Ensure the background covers the entire screen */
  display: flex;
  flex-direction: column; /* Adjust to include the notification button */
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-family: 'Arial', sans-serif;
  color: #fff;
  margin: 0;
}

/* Links for login and signup at the top-right */
.top-right-links {
  position: absolute;
  top: 10px; /* Adjusted to not overlap with notification button */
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

/* Weather Header with centered title and search bar */
.weather-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 50px; /* Adjusted for notification button */
}

.weather-title {
  font-size: 3rem;
  font-weight: bold;
  color: #fff;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.search-bar {
  margin-top: 20px;
  display: flex;
  justify-content: center; /* Center search bar horizontally */
  align-items: center;
}

.search-input {
  padding: 12px;
  width: 300px;
  border-radius: 25px;
  border: 1px solid #ccc;
  margin-right: 10px;
  font-size: 1.1rem;
  transition: 0.3s ease;
}

.search-input:focus {
  outline: none;
  box-shadow: 0 0 8px rgba(0, 123, 255, 0.6);
}

.get-weather {
  padding: 12px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.3s ease;
}

.get-weather:hover {
  background-color: #0056b3;
  transform: scale(1.1);
}

/* Notification Button */
.notification-button {
  position: absolute;
  top: 10px;
  right: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.notification-button:hover {
  background-color: #0056b3;
}
</style>
