import httpInstance from '@/utils/http'
//获取banner

export function getBanner(){
    return httpInstance.get('/home/banner')
}