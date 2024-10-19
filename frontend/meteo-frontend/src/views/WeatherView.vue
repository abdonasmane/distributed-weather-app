<template>
  <div>
    <input v-model="city" placeholder="Enter a city name">
    <button @click="getWeather">Get Weather</button>
    <div v-if="weatherData && weatherData.success">
      <h2>Weather in {{ weatherData.data.city }}</h2>
      <p>Temperature: {{ weatherData.data.temperature }}</p>
      <p>Description: {{ weatherData.data.description }}</p>
      <p>Humidity: {{ weatherData.data.humidity }}</p>
      <p>Pressure: {{ weatherData.data.pressure }} </p>
      <p>Wind Speed: {{ weatherData.data.wind_speed }} </p>
    </div>
    <div v-else-if="weatherData && !weatherData.success">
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
        const response = await this.$http.post('/weather', { city: this.city });
        this.weatherData = response.data; // response.data contains the success flag and data payload
      } catch (error) {
        console.error('There was an error:', error);
        this.weatherData = { success: false, message: 'Failed to retrieve data' };
      }
    }
  }
}
</script>

