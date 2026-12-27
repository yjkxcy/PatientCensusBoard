<script setup lang="ts">
import Bed  from './Bed.vue';
import {computed} from "vue";
import useFloorData from "@/hooks/useFloorData.ts"
import {useRoute} from "vue-router"



// 获取地址栏传入的参数
const route = useRoute()
// console.log(route.query.fnum)
// 转换为字符串类型
const fnum = computed(() => {
  const q = route.query.fnum
  return (Array.isArray(q) ? q[0] : q) || '2'   // 默认 2 楼
})
const {floordata, length} = useFloorData(fnum)
// console.log(floordata)

// 计算对象长度，用于设置网格大小
// const grid_count = computed(()=>{return Object.keys(floordata).length})
const grid_count = length
</script>

<template>
  <div class="floor-card" :class="`grid-${grid_count}`" >
    <!-- <Bed v-for="(data, id) in floor_data" :key=id :data="data"></Bed> -->
     <Bed v-for="(data) in floordata" :key=data.id v-bind="data"></Bed>
   </div>
</template>

<style scoped>
.floor-card {
  display: grid;
  gap: 5px;
  padding: 0px 10px 10px;
}

.grid-16 {
    grid-template-columns: repeat(4, 1fr); /*控制水平方向个数*/
}

.grid-20 {
    grid-template-columns: repeat(5, 1fr); /*控制水平方向个数*/
}

.grid-24 {
    grid-template-columns: repeat(6, 1fr); /*控制水平方向个数*/
}

.grid-28 {
    grid-template-columns: repeat(7, 1fr); /*控制水平方向个数*/
}
</style>
