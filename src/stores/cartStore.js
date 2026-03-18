//封装购物车模块

import {defineStore} from 'pinia'
import {ref, reactive, computed} from 'vue'
export const useCartStore = defineStore('cart',()=>{
    // 使用 reactive 替代 ref，避免持久化插件导致的类型问题
    const cartList = reactive([])

    const addCart = (goods)=>{
        //已添加过-count+1
        //没添加过-直接 push
        //思路：从匹配传递过来的商品对象中的 skuId 能不能在 cartList 中找到，找到了就是添加过
        console.log(cartList)
        const item = cartList.find((item)=>goods.skuId === item.skuId)
        if(item){
            item.count+=goods.count
        }else{
            cartList.push(goods)
        }
    }
    const delCart =(skuId)=>{
        // 1 思路一 splice
        // 2 思路二 filter
        const index = cartList.findIndex((item)=>item.skuId === skuId)
        cartList.splice(index,1)

    }
    //计算属性
    //1.总数
    const allCount=computed(()=>cartList.reduce((a,c)=>a+c.count,0))
    const allPrice=computed(()=>cartList.reduce((a,c)=>a+c.count*c.price,0))
    return {cartList,addCart,delCart,allCount,allPrice}
},{
    persist: true
})