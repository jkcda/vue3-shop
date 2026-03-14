import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  //配置路由
  routes: [
    {
      path:'/',
      component:Layout,
      children:[{
        //path为空自动挂载二级路由组件
        path:'',
        component:Home,
      },
      {
        path:'category/:id',
        component:Category,
      }]
    },
    {
      path:'/Login',
      component:Login,
    }
  ],
})

export default router
