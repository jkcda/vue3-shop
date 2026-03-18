
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
//引入初始化样式
import '@/styles/common.scss'
import App from './App.vue'
import router from './router'
import { lazyPlugin } from '@/direvtives/index'
import { componentsPlugin } from '@/components/index'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
//注册持久化插件 - 必须在 app.use(pinia) 之后
pinia.use(piniaPluginPersistedstate)
app.use(router)
app.use(lazyPlugin)
app.use(componentsPlugin)
app.mount('#app')
