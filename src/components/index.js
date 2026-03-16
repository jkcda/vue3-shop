// 全局组件注册
import ImgView from './ImgView/index.vue'
import Sku from './XtxSku/index.vue'
export const componentsPlugin = {
    install(app){
        //app.component('组件名',组件对象)
        app.component('ImgView',ImgView)
        app.component('Sku',Sku)

    }
}