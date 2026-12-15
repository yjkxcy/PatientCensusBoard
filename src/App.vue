<script setup lang="ts">
import Bed  from './components/Bed.vue';
import { onMounted, reactive, ref, computed, onUnmounted } from "vue";

// const data = {
//   exists: true,
//   is_medical: true,
//   is_admitted: true,
//   data: {"xm": "王五", "ch":"206房22床", "nl": "88", "zyts": "30",
//          "xb":"男", "lxdh":"13800000001", "rzsj":"2026-10-08", "zyh":"202300001", "zzysmc":"李四", "jbmc":"帕金森", 
//   }
// }


const data = {
  exists: true,
  is_medical: false,
  is_admitted: true,
  data: {"ch":"501房01床", "xm":"王五", "nl":"78", "xb":"男", "ywwt":"是", "yxwc":"否",
         "lxdh":"13800000000", "rzsj":"2026-10-20", "ysjj1":"糖餐", "ysjj2":"糖餐"}
}

const floor_data = {
  id0: data,
  id1: data,
  id2: data,
  id3: data,
  id4: data,
  id5: data,
  id6: data,
  id7: data,
  id8: data,
  id9: data,
  id10: data,
  id11: data,
  id12: data,
  id13: data,
  id14: data,
  id15: data,
  id16: data,
  id17: data,
  id18: data,
  id19: data
  
}
// 计算对象长度，用于设置网格大小
const grid_count = computed(()=>{return Object.keys(floor_data).length})
</script>

<template>
  <div class="floor-card" :class="`grid-${grid_count}`" >
    <!-- <Bed v-for="(data, id) in floor_data" :key=id :data="data"></Bed> -->
     <Bed v-for="(data, id) in floor_data" :key=id v-bind="data"></Bed>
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
