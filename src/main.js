

import { createApp } from 'vue'
import { createPinia } from 'pinia'
//引入初始化样式
import '@/styles/common.scss'
import App from './App.vue'
import router from './router'
import { lazyPlugin } from '@/direvtives/index'
import { componentsPlugin } from '@/components/index'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(lazyPlugin)
app.use(componentsPlugin)
app.mount('#app')
