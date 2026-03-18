//管理用户数据相关
import {defineStore} from 'pinia'
import {ref} from 'vue'
import {loginAPI} from "@/apis/user"
export const useUserStore = defineStore('user', () => {
//   1.定义管理用户的数据的 State
        const userInfo = ref({})
    //  2.定义获取接口数据的 action 函数
        const getUserInfo = async ({account,password})=>{
          const res= await  loginAPI({account,password})
          userInfo.value = res.data.result
          console.log(res.data.result)
        }
        // 退出登入
        const clearUserInfo = ()=>{
            userInfo.value = {}
        }
    // 3.return state 和 action
    return{userInfo,getUserInfo,clearUserInfo}
}, {
    persist: true
})