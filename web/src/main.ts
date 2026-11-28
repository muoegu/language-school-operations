import './assets/css/main.css'

import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import ui from '@nuxt/ui/vue-plugin'

import App from './App.vue'
import { i18n } from './i18n'
import router from './router'

createApp(App).use(router).use(ui).use(i18n).use(VueQueryPlugin).mount('#app')
