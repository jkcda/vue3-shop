import httpInstance from '@/utils/http'
//获取banner

export function getBanner(){
    return httpInstance.get('/home/banner')
}
//获取新鲜好物
export const getNewAPI = ()=>{
    return httpInstance.get('/home/new')
}
//获取人气推荐
export const getHotAPI = ()=>{
    return httpInstance.get('/home/hot')
}
/**
 * @description: 获取所有商品模块
 * @param {*}
 * @return {*}
 */
export const getGoodsAPI = () => {
  return httpInstance({
    url: '/home/goods'
  })
}