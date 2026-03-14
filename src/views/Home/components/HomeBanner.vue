<script setup>
import { getBanner } from '@/apis/home'
import { onMounted } from 'vue'
import {ref} from 'vue'
// 定义banner数据
const bannerList =ref([])
const fetchBanner =async ()=>{
    const res=bannerList.value = await getBanner()
    //console.log(res.data)
    bannerList.value  = res.data.result
}
onMounted(()=>{
    fetchBanner()
})
</script>



<template>
  <div class="home-banner">
    <el-carousel height="500px">
      <el-carousel-item v-for="item in bannerList" :key="item.id">
        <img :src="item.imgUrl" alt="">
      </el-carousel-item>
    </el-carousel>
  </div>
</template>



<style scoped lang='scss'>
.home-banner {
  width: 1240px;
  height: 500px;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 98;

  img {
    width: 100%;
    height: 500px;
  }
}
</style>