import { createApp } from 'vue'

import "~/styles/index.scss"

import 'element-plus/theme-chalk/src/message.scss'
import 'element-plus/theme-chalk/src/message-box.scss'

import App from './App.vue'

const app = createApp(App)
app.mount('#app')
