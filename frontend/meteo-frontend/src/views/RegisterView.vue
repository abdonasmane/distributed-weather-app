<template>
    <div class="auth-view">
      <h2>Register</h2>
      <form @submit.prevent="submitRegister">
        <input type="text" v-model="username" placeholder="Username" class="auth-input" />
        <input type="password" v-model="password" placeholder="Password" class="auth-input" />
        <input type="password" v-model="confirmPassword" placeholder="Confirm Password" class="auth-input" />
        <button type="submit" class="auth-button">Register</button>
      </form>
    </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      confirmPassword: '',
    };
  },
  methods: {
    async submitRegister() {
      if (!this.username || !this.password || !this.confirmPassword) {
        alert('Please fill in all fields.');
        return;
      }

      if (this.password !== this.confirmPassword) {
        alert('Passwords do not match.');
        return;
      }

      try {
        const response = await this.$http.post('/api/users/register', {
          username: this.username,
          password: this.password,
        });

        if (response.status === 201) {
          alert('Registration successful! You can now log in.');
        }
      } catch (error) {
        console.error('Registration error:', error);
        alert(
          error.response?.data?.message || 'An error occurred during registration.'
        );
      }
    },
  },
};
</script>

<style scoped>
.auth-view {
  text-align: center;
  max-width: 400px;
  margin: 0 auto;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.auth-input {
  display: block;
  width: calc(100% - 20px);
  margin: 10px auto;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.auth-button {
  padding: 10px 20px;
  font-size: 1rem;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s, transform 0.2s;
}

.auth-button:hover {
  background: linear-gradient(135deg, #0056b3, #003f7f);
  transform: scale(1.05);
}
</style>
