import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Vuetify + Vite transform
import vuetify from './plugins/vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

// VCalendar
import VCalendar from 'v-calendar'
import 'v-calendar/dist/style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)   // Vuetify components (VDatePicker included) are auto-registered
app.use(VCalendar) // VCalendar plugin

app.mount('#app')
