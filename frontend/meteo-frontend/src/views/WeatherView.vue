<template>
  <div v-if="weatherData && weatherData.success" class="weather-display">
    <h2>{{ weatherData.data.city }}</h2>
    <div class="weather-details">
      <div class="weather-info">
        <p>🌡️ Temperature: <span>{{ weatherData.data.temperature }}</span></p>
        <p>💧 Humidity: <span>{{ weatherData.data.humidity }}</span></p>
        <p>📊 Pressure: <span>{{ weatherData.data.pressure }}</span></p>
        <p>💨 Wind Speed: <span>{{ weatherData.data.wind_speed }}</span></p>
      </div>
      <div class="weather-icon">
        <img
          :src="getWeatherIcon(weatherData.data.icon)"
          :alt="weatherData.data.description"
        />
        <p>{{ weatherData.data.description }}</p>
      </div>
    </div>
  </div>

  <!-- Message d'erreur -->
  <div v-else-if="weatherData && !weatherData.success" class="error-message">
    {{ weatherData.message }}
  </div>
</template>

<script>
export default {
  props: {
    city: String
  },
  data() {
    return {
      city: this.city,  // Initialise avec la ville passée en prop
      weatherData: null, // Stocke les données météo
    };
  },
  methods: {
    async getWeather() {
      try {
        const response = await this.$http.post('/api/weather', { city: this.city });
        this.weatherData = response.data; // response.data contains the success flag and data payload
      } catch (error) {
        console.error('There was an error:', error);
        this.weatherData = { success: false, message: 'Failed to retrieve data' };
      }
    },
    getWeatherIcon(icon) {
      return `https://openweathermap.org/img/wn/${icon}@2x.png`;
    },
  },
  watch: {
    city(newCity) {
      this.weatherData = null;
      if (newCity) {
        this.getWeather();
      }
    }
  },
  mounted() {
    if (this.city) {
      this.getWeather();
    }
  }
};
</script>

<style scoped>
/* Weather Display */
.weather-display {
  background: linear-gradient(to bottom, #4facfe, #00f2fe);
  border-radius: 8px;
  padding: 2rem;
  width: 420px; /* Match the width of the search bar + button */
  margin: 2rem auto;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
}

.weather-display h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.weather-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
}

.weather-info p {
  font-size: 1rem;
  margin: 0.5rem 0;
}

.weather-info span {
  font-weight: bold;
}

.weather-icon img {
  width: 100px;
}

.weather-icon p {
  margin-top: 0.5rem;
  font-size: 1.1rem;
}

/* Error Message */
.error-message {
  background: rgba(255, 0, 0, 0.1);
  color: red;
  padding: 1rem;
  border-radius: 8px;
  max-width: 420px; /* Match the width of the weather display */
  margin: 2rem auto;
  text-align: center;
}
</style>
