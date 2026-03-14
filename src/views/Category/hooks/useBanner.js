import { ref,onMounted } from 'vue'
import {getBanner} from '@/apis/category'


export function useBanner(){
    const bannerList =ref([])
const fetchBanner =async ()=>{
    const res=bannerList.value = await getBanner({
        distributionSite:'2'
    })
    //console.log(res.data)
    bannerList.value  = res.data.result
}
onMounted(()=>{
    fetchBanner()
})
return {bannerList,fetchBanner}
}