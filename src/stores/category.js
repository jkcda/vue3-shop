import { ref} from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout'
import { onMounted } from 'vue'

export const useCategoryStore = defineStore('category', () => {
    //导航列表数据管理
    //state导航列表数据
  const categoryList = ref([])
    //action获取导航列表数据
    const fetchCategory = async () =>{
    const res = await getCategoryAPI()
    console.log(res.data.result)
    // 在函数内部更新响应式变量的值
    categoryList.value = res.data.result
}
  return { categoryList, fetchCategory }
})
