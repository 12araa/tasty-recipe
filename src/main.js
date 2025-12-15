import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import {createRouter, createWebHistory} from 'vue-router'
import {routes} from './routes'
import {store} from './store/index'


const router = createRouter({
		history: createWebHistory(),
		routes,
		scrollBehavior(to, from, savedPosition) {
			return {top: 0};
		}
})

const app = createApp(App)
app.use(store)
app.use(router)
app.mount('#app')