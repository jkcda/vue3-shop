//封装购物车模块

import {defineStore} from 'pinia'
import {ref, computed} from 'vue'
import {insertCartAPI, findNewCartListAPI, delCartListAPI} from '@/apis/cartList'


export const useCartStore = defineStore('cart', () => {
    const cartList = ref([])
    
     //获取最新购物车列表 action
    const updateCartList = async () =>{
        const res = await findNewCartListAPI()
        cartList.value = res.data.result
    }
    // 添加商品到购物车
    const addCart = async (goods) => {
        // 在函数内部调用 useUserStore
        const {useUserStore} = await import('@/stores/userStore')
        const userStore = useUserStore()
        const isLogin = computed(()=> userStore.userInfo.token)
        
        if(isLogin.value){
            const {skuId, count}= goods
            await insertCartAPI({skuId,count})
            updateCartList()
            // console.log(23333,cartList.value)
        }else{
            const item = cartList.value.find((item) => goods.skuId === item.skuId)
        if(item){
            item.count += goods.count
        }else{
            cartList.value.push(goods)
            console.log(cartList.value)
        }
    }
        }
        
    
    // 删除购物车商品
    const delCart = async (skuId) => {
        // 在函数内部调用 useUserStore
        const {useUserStore} = await import('@/stores/userStore')
        const userStore = useUserStore()
        const isLogin = computed(()=> userStore.userInfo.token)
        
        if(isLogin.value){
            // 调用接口实现
            await delCartListAPI([skuId])
            updateCartList()
        }else{
            //还可以使用 fliter 实现
            const index = cartList.value.findIndex((item) => item.skuId === skuId)
            cartList.value.splice(index, 1)
        }
        
    }
    //清除购物车
    const clearCart =()=>{
        cartList.value = []
    }
  
   
    // 计算属性：总件数
    const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
    
    // 计算属性：总价
    const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))

    const singleCheck= (skuId, selected)=>{
        //通过 id 找到要修改那一项，改为传过来的 selected
        const item = cartList.value.find((item) => item.skuId === skuId)
        item.selected = selected
    }
    //是否全选
    const isAll = computed(()=> cartList.value.every((item) => item.selected))
    //全选
    const allCheck = (selected)=>{
        cartList.value.forEach((item) => item.selected = selected)
    }
    //计算选中的商品价格之和
    const allCheckPrice = computed (()=> cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count * c.price, 0))
    //计算选中的商品数量之和

    const allCheckCount = computed (()=> cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count , 0))

    return { cartList, addCart, delCart, allCount, allPrice ,singleCheck,isAll ,allCheck,allCheckPrice,allCheckCount,clearCart,updateCartList}
}, {
    persist: true
})