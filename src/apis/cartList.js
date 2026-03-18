//封装购物车
import request from '@/utils/http'

export const insertCartAPI =async ({skuId,count}) => {
    return request({
        url:'/member/cart',
        method:'POST',
        data:{
            skuId,
            count
        }

    })
}

//获取最新的购物车列表
export const findNewCartListAPI =async () => {
    return request({
        url:'/member/cart'
        
    })
}
//删除
export const delCartListAPI =async (ids) => {
    return request({
        url:'/member/cart',
        method:'DELETE',
        data:{
            ids
        }
    })
}
//合并购物车
export const mergeCartListAPI =async (data) => {
    return request({
        url:'/member/cart/merge',
        method:'POST',
        data
    })
}
