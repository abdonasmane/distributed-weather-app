<template>
  <!-- Modal Window for Managing Favorite Cities -->
  <div v-if="showFavorites" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content" @click.stop>
      <h2>Preferred Cities</h2>
      <div class="city-list">
        <div v-for="city in preferredCities" :key="city._id" class="city-item">
          <span>{{ city.city_name }}</span>
          <button @click="removeCity(city.city_name)">Remove</button>
        </div>
      </div>
      <input 
        v-model="newCity" 
        placeholder="Search for a city"
        autocomplete="off" 
      />
      <button @click="addCity">Add City</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';

export default {
  props: {
    showFavorites: {
      type: Boolean,
      required: true
    },
    closeModal: {
      type: Function,
      required: true
    }
  },
  setup(props) {
    const preferredCities = ref([]);
    const newCity = ref('');

    // Fetch the user's favorite cities when the component is mounted
    const fetchFavoriteCities = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.error('No token found');
          return;
        }

        const response = await axios.get('/api/users/favorites', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.status === 200) {
          preferredCities.value = response.data.favorites;
        } else {
          console.error('Failed to fetch favorite cities');
        }
      } catch (error) {
        console.error('Error fetching favorite cities:', error);
      }
    };

    const addCity = async () => {
      try {
        const cityName = newCity.value.trim();
        if (!cityName) {
          console.error('City name cannot be empty');
          return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
          console.error('No token found');
          return;
        }

        // Add city to the backend
        await axios.post('/api/users/favorites', { city_name: cityName }, {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        // Update the local list of preferred cities
        preferredCities.value.push({ city_name: cityName });
        newCity.value = ''; // Clear the input field
      } catch (error) {
        console.error('Error adding city:', error);
      }
    };

    const removeCity = async (cityName) => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.error('No token found');
          return;
        }

        // Remove city from the backend
        await axios.delete('/api/users/favorites', {
          data: { city_name: cityName },
          headers: { 'Authorization': `Bearer ${token}` },
        });

        // Update the local list of preferred cities
        preferredCities.value = preferredCities.value.filter(city => city.city_name !== cityName);
      } catch (error) {
        console.error('Error removing city:', error);
      }
    };

    // Fetch user's favorite cities on component mount
    onMounted(() => {
      fetchFavoriteCities();
    });

    return { preferredCities, newCity, addCity, removeCity };
  }
};
</script>

<style scoped>
/* Modal Styles */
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
.modal-content h2 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.5rem; /* Ensure the font is large enough */
  color: #333; /* Set a visible color */
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 400px;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
}

.city-list {
  margin-bottom: 1rem;
}

.city-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  color: #333;
}

button {
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  padding: 0.3rem 0.6rem;
}

button:hover {
  background-color: #0056b3;
}



.close-btn:hover {
  background-color: #c82333;
}
</style>
