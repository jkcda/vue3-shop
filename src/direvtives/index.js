//定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'
export const lazyPlugin = {
    install(app){
        //自定义指令
    app.directive('img-lazy',{
        mounted(el,binding){
            //el 指令绑定的元素
            //binding 指令相关的信息对象，.vaule 指令的绑定值
            const { stop } = useIntersectionObserver(
    el,
    ([{isIntersecting}]) => {
        console.log(isIntersecting)
        if(isIntersecting){
            //进入视口区域，加载图片
            el.src=binding.value
            stop()
        }
    },
)
    }
})
    }

}
