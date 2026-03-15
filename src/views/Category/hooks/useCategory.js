import { ref, onMounted } from 'vue'
import {getCategoryAPI} from '@/apis/category'
import {useRoute} from 'vue-router'
import {onBeforeRouteUpdate} from 'vue-router'

export function useCategory(){
    const route = useRoute()
    const categoryData = ref({})

//动态id, route.params.id 默认值
    const getCategory = async (id = route.params.id)=>{
    const res = await getCategoryAPI(id)
    categoryData.value = res.data.result
    //console.log(res)
    
}
//目标路由参数变化时，可以把分类数据接口重新发送,to能够获取最新的路由参数
onBeforeRouteUpdate((to)=>{
    //console.log('路由参数变化了')
    getCategory(to.params.id)
})
onMounted(()=>{
    getCategory()
})
return{categoryData,getCategory}
}