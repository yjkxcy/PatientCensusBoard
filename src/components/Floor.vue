<script setup lang="ts">
import Bed  from './Bed.vue';
import { onMounted, reactive, ref, computed, onUnmounted } from "vue";
import useFloorData from "@/hooks/useFloorData"

const {floordata} = useFloorData()

console.log(floordata)

// 计算对象长度，用于设置网格大小
const grid_count = computed(()=>{return Object.keys(floordata).length})
</script>

<template>
  <div class="floor-card" :class="`grid-${grid_count}`" >
    <!-- <Bed v-for="(data, id) in floor_data" :key=id :data="data"></Bed> -->
     <Bed v-for="(data, id) in floordata" :key=id v-bind="data"></Bed>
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
