<template>
    <div class="notification-column">
      <div class="notification-header">
        <h2>Notifications</h2>
        <button @click="closeColumn">Close</button>
      </div>
      <div class="notification-item" v-for="alert in alerts" :key="alert._id">
        <p><strong>{{ alert.city_name }}</strong> - Rain Alert: {{ alert.rain_alert.rain_volume }} mm starting at {{ formatDate(alert.rain_alert.start_time) }}</p>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue';
  import axios from 'axios';
  
  export default {
    props: {
      closeColumn: {
        type: Function,
        required: true
      }
    },
    setup(props) {
      const alerts = ref([]);
  
      const fetchAlerts = async () => {
        try {
          const token = localStorage.getItem('token');
          if (!token) {
            console.error('No token found');
            return;
          }
  
          const response = await axios.get('/api/users/favorites', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
  
          if (response.status === 200) {
            const favorites = response.data.favorites;
            alerts.value = favorites.filter(city => city.rain_alert !== null);
          } else {
            console.error('Failed to fetch alerts');
          }
        } catch (error) {
          console.error('Error fetching alerts:', error);
        }
      };
  
      const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        const date = new Date(dateString.replace(' ', 'T'));
        return date.toLocaleDateString('en-US', options);
      };
  
      onMounted(() => {
        fetchAlerts();
      });
  
      return { alerts, formatDate };
    }
  };
  </script>
  
  <style scoped>
  .notification-column {
    position: fixed;
    top: 10%;
    right: 20px;
    width: 300px;
    background-color: #007bff;
    color: white;
    padding: 10px 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    border-radius: 8px;
  }
  
  .notification-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  
  .notification-item {
    margin-bottom: 10px;
    padding: 10px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 5px;
  }
  
  .notification-item p {
    margin: 0;
  }
  
  .notification-header button {
    background-color: transparent;
    color: white;
    border: none;
    cursor: pointer;
  }
  
  .notification-header button:hover {
    text-decoration: underline;
  }
  </style>
  