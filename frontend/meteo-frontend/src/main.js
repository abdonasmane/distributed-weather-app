import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'

const app = createApp(App)

// Set base URL for all HTTP requests
// axios.defaults.baseURL = 'http://localhost:3000';
const backendUrl = import.meta.env.VITE_BACKEND_URL;

axios.defaults.baseURL = backendUrl;

// Make axios available via this.$http in your components
app.config.globalProperties.$http = axios;

app.use(router)

app.mount('#app')


