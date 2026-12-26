<script setup lang="ts">
import Floor from './components/Floor.vue';
import { useFullscreen } from '@/hooks/useFullScreen'
import useServerTime  from '@/hooks/useServerTime'

const { toggleFullscreen } = useFullscreen()
const { serverTime } = useServerTime()


</script>

<template>
  <div class="navigation">
    <div class="logo">
      <button type="button" @click="toggleFullscreen">
        <img src="@/assets/images/公司LOGO.png" alt="企业LOGO">
      </button>
    </div>
    <div class="title">
      <h1>信息一览表</h1>
    </div>
    <div class="nowtime">
      <h3>{{ serverTime }}</h3>
      <!-- <h3 id="time-display">{{ serverTime }}</h3> -->
    </div>
  </div>
  <div class="content">
    <!-- <Floor></Floor> -->
     <RouterView></RouterView>
  </div>
</template>

<style scoped>
/* 全局重置与基础样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', Arial, sans-serif;
}

/* 布局容器 */
.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 99%;
  /* max-width: 1800px; */
  margin: 0 auto;
  padding: 0 60px;
  background-color: #1a2b3c;
  color: white;

}

.logo button {
  background-color: #1a2b3c;
  all: unset;
  /* 在某些浏览器中不支持，但可以作为重置的开始 */
  margin: 0;
  /* 重置外边距 */
  padding: 0;
  /* 重置内边距 */
  border: none;
  /* 移除边框 */
  background: none;
  /* 移除背景 */
  outline: none;
  /* 移除轮廓 */
  box-shadow: none;
  /* 移除阴影 */
}

.logo img {
  height: 60px;
  width: auto;
  transition: opacity 0.3s;
}

.logo img:hover {
  opacity: 0.9;
}

.title h1 {
  font-size: 60px;
  /* line-height: 1.2; */
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 40px;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
}
</style>