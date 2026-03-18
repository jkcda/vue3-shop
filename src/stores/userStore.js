//管理用户数据相关
import {defineStore} from 'pinia'
import {ref} from 'vue'
import {loginAPI} from "@/apis/user"
import {useCartStore} from './cartStore'
import {mergeCartListAPI} from '@/apis/cartList'

export const useUserStore = defineStore('user', () => {
//   1.定义管理用户的数据的 State
        const userInfo = ref({})
        const cartStore = useCartStore()
    //  2.定义获取接口数据的 action 函数
        const getUserInfo = async ({account,password})=>{
          const res= await  loginAPI({account,password})
          userInfo.value = res.data.result
          console.log(res.data.result)
          //合并购物车
          await mergeCartListAPI(cartStore.cartList.map(item=>{
           return {
            skuId:item.skuId,
            selected:item.selected,
            count:item.count
        }
          }))
          cartStore.updateCartList()
        }
        // 退出登入
        const clearUserInfo = ()=>{
            userInfo.value = {}
            // 清空购物车
           cartStore.clearCart()
        }
    // 3.return state 和 action
    return{userInfo,getUserInfo,clearUserInfo}
}, {
    persist: true
})