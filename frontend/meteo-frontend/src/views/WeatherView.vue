<template>
  <div class="weather-view">
    <input v-model="city" placeholder="Enter a city name" class="search-bar" />
    <button @click="getWeather" class="fetch-button">Get Weather</button>
    <div v-if="weatherData && weatherData.success" class="weather-data">
      <h3>Weather in {{ weatherData.data.city }}</h3>
      <p>Temperature: {{ weatherData.data.temperature }}</p>
      <p>Description: {{ weatherData.data.description }}</p>
      <p>Humidity: {{ weatherData.data.humidity }}</p>
      <p>Pressure: {{ weatherData.data.pressure }}</p>
      <p>Wind Speed: {{ weatherData.data.wind_speed }}</p>
    </div>
    <div v-else-if="weatherData && !weatherData.success" class="error-message">
      <p>{{ weatherData.message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      city: '',
      weatherData: null // Holds the entire JSON response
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
    }
  }
}
</script>

<style scoped>
.weather-view {
  text-align: center;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.weather-data {
  color: black;
}

.search-bar {
  padding: 10px;
  width: calc(100% - 20px);
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.fetch-button {
  margin-top: 10px;
  padding: 10px 20px;
  font-size: 1rem;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}

.fetch-button:hover {
  background: linear-gradient(135deg, #0056b3, #003f7f);
  transform: scale(1.05);
}

.weather-data {
  margin-top: 20px;
  padding: 10px;
  border-top: 1px solid #ddd;
}

.error-message {
  color: red;
  margin-top: 10px;
}
</style>
