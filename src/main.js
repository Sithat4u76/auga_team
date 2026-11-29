import { createApp } from 'vue'
import gsap from 'gsap'
import App from './App.vue'
import './styles/main.css'

// Let entrances finish on time even on low-frame-rate / integrated GPUs.
gsap.ticker.lagSmoothing(0)

createApp(App).mount('#app')
