<template>
    <div class="auth-view">
      <h2>Login</h2>
      <form @submit.prevent="submitLogin">
        <input type="text" v-model="username" placeholder="Username" class="auth-input" />
        <input type="password" v-model="password" placeholder="Password" class="auth-input" />
        <button type="submit" class="auth-button">Login</button>
      </form>
    </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
    };
  },
  methods: {
    async submitLogin() {
      if (!this.username || !this.password) {
        alert('Please fill in both fields.');
        return;
      }

      try {
        const response = await this.$http.post('/api/users/login', {
          username: this.username,
          password: this.password,
        });

        if (response.status === 200) {
          alert(`Welcome, ${this.username}!`);
          // Optional: Redirect or perform another action on successful login
          // this.$router.push('/dashboard'); 
        }
      } catch (error) {
        console.error('Login error:', error);
        alert(
          error.response?.data?.message || 'An error occurred during login.'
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
