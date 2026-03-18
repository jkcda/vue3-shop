<script setup> 
  import Nav from '@/views/Layout/components/nav.vue'
  import Footer from '@/views/Layout/components/footer.vue'
  import Header from '@/views/Layout/components/Header.vue'
  import Fixed from '@/views/Layout/components/Fixed.vue'
  import {onMounted} from 'vue'

  //触发获取导航列表的action
  import {useCategoryStore} from '@/stores/categoryStore'
  const categoryStore = useCategoryStore()
  onMounted(()=>{
    categoryStore.fetchCategory()
  })  
</script>


<template>
    <div class="layout-container">
      <Fixed/>
      <Nav/>
      <Header/>
      <main class="main-content">
        <!-- 添加key破坏复用机制 强制销毁重置 -->
        <!-- <RouterView :key="$route.fullPath"/> -->
        <RouterView />
      </main>
      <Footer/>
    </div>
</template>

<style lang="scss" scoped>
.layout-container {
  // 关键：使用 min-height 而非 height，实现 Sticky Footer 效果
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  // flex: 1 让内容区自动占据剩余空间，把 footer 挤到底部
  flex: 1;
  width: 100%;
}
</style>
