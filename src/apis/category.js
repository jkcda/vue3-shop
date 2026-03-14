import request from '@/utils/http'

export const getCategoryAPI = (id )=>{
    return request({
        url:'/category',
        params:{
            id
        }
    })
}

export function getBanner(params= {}){
    //默认值为1，PC端展示
    const {distributionSite = '1'} = params
    return request({
        url:'/home/banner',
        params:{
            distributionSite
        }
    })
}
