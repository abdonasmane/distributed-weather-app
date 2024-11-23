<script setup>
import { useRouter } from 'vue-router';
import WeatherView from './views/WeatherView.vue'; // Weather view component

// Navigation
const router = useRouter();
const goToRegister = () => router.push('/register');
const goToLogin = () => router.push('/login');
</script>

<template>
  <div class="homepage">
    <!-- Hero Section -->
    <header class="hero">
      <h1>Welcome to WeatherWatcher</h1>
      <p>Your go-to platform for real-time weather updates!</p>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <!-- Weather Viewer -->
      <section class="weather-section">
        <h2>Check the Weather</h2>
        <WeatherView />
      </section>

      <!-- Authentication Buttons -->
      <section class="auth-section">
        <h2>Join Us</h2>
        <div class="auth-buttons">
          <button @click="goToRegister" class="auth-button">Register</button>
          <button @click="goToLogin" class="auth-button">Login</button>
        </div>
      </section>
    </main>
  </div>
  <router-view />
</template>

<style scoped>
/* General Styles */
body {
  margin: 0;
  font-family: 'Arial', sans-serif;
  background: linear-gradient(135deg, #2193b0, #6dd5ed); /* Gradient background */
  color: #333;
}

/* Hero Section */
.hero {
  text-align: center;
  padding: 50px 20px;
  color: white;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.hero p {
  font-size: 1.2rem;
  margin-top: 0;
}

/* Main Content */
.main-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

/* Weather Section */
.weather-section {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.weather-section h2 {
  margin-bottom: 20px;
  color: #007bff;
}

/* Authentication Section */
.auth-section {
  text-align: center;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.auth-section h2 {
  margin-bottom: 20px;
  color: #007bff;
}

.auth-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.auth-button {
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  transition: background-color 0.3s, transform 0.2s;
}

.auth-button:hover {
  background: linear-gradient(135deg, #0056b3, #003f7f);
  transform: scale(1.05);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .main-content {
    padding: 10px;
  }

  .auth-buttons {
    flex-direction: column;
  }
}
</style>
