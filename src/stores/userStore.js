//管理用户数据相关
import {defineStore} from 'pinia'
import {ref} from 'vue'
import {loginAPI} from "@/apis/user"
import {mergeCartListAPI} from '@/apis/cartList'

export const useUserStore = defineStore('user', () => {
//   1.定义管理用户的数据的 State
        const userInfo = ref({})
    //  2.定义获取接口数据的 action 函数
        const getUserInfo = async ({account,password})=>{
          const res= await  loginAPI({account,password})
          userInfo.value = res.data.result
          console.log(res.data.result)
          //合并购物车 - 在函数内部调用 useCartStore
          const {useCartStore} = await import('@/stores/cartStore')
          const cartStore = useCartStore()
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
            // 清空购物车 - 直接导入使用，避免循环依赖
            import('@/stores/cartStore').then(({useCartStore}) => {
                const cartStore = useCartStore()
                cartStore.clearCart()
            })
        }
    // 3.return state 和 action
    return{userInfo,getUserInfo,clearUserInfo}
}, {
    persist: true
})