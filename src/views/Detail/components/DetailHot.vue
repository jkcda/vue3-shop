<script setup>
import {fetchHotGoodsAPI}  from '@/apis/detail'
import {ref,onMounted,computed,watch} from 'vue'
import {useRoute} from 'vue-router'
//设计 props 参数，适配不同 title 和数据
const props = defineProps({
  Type: {
    type: Number
  }
})
const TYPEMAP = {
  1:'24 小时热榜',
  2:'周热榜'
}
const title =computed(()=>{ return TYPEMAP[props.Type] })
// 1.封装接口
const hotList = ref([])
const route=useRoute()
const getHotList=async ()=>{
  const res =await fetchHotGoodsAPI({id:route.params.id,type:props.Type})
  hotList.value=res.data.result
  console.log('热榜数据已更新:', res.data.result)
}
onMounted(()=>{
  console.log('DetailHot 组件已挂载，当前路由 ID:', route.params.id)
  getHotList()
})

// 监听路由参数变化，重新获取数据
watch(() => route.params.id, (newId, oldId) => {
  console.log(`路由 ID 从 ${oldId} 变为 ${newId}，重新加载热榜数据`)
  getHotList()
})
// 2 调用接口渲染模板
</script>


<template>
  <div class="goods-hot">
    <h3>{{title}}</h3>
    <!-- 商品区块 -->
    <RouterLink :to="`/detail/${item.id}`" class="goods-item" v-for="item in hotList" :key="item.id">
      <img :src="item.picture" alt="" />
      <p class="name ellipsis">{{item.name}}</p>
      <p class="desc ellipsis">{{item.desc}}</p>
      <p class="price">&yen;{{item.price}}</p>
    </RouterLink>
  </div>
</template>


<style scoped lang="scss">
.goods-hot {
  h3 {
    height: 70px;
    background: $helpColor;
    color: #fff;
    font-size: 18px;
    line-height: 70px;
    padding-left: 25px;
    margin-bottom: 10px;
    font-weight: normal;
  }

  .goods-item {
    display: block;
    padding: 20px 30px;
    text-align: center;
    background: #fff;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }
}
</style>