<script setup lang="ts">
import type { st } from 'vue-router/dist/index-IHOZ_27k.js';
import type { b } from 'vue-router/dist/options-E-rUFAg6.mjs';

// 父组件传入
type BedData = {
  ch: string   // 床号
  xm: string   // 姓名
  nl: string   // 年龄
  xb: string   // 性别
  lxdh: string  // 联系电话
  rzsj: string    // 入住时间
  ywwt?: string   // 药物委托
  yxwc?: string   // 允许外出
  ysjj1?: string  // 饮食禁忌1
  ysjj2?: string  // 饮食禁忌2
  zyts?: string    // 住院天数
  zyh?: string     // 住院号码
  jbmc?: string    // 诊断名称
  zzysmc?: string  // 主治医生
}

// 养老 {"ch":"501房01床", "xm":"王五", "nl":"78", "xb":"男", "ywwt":"是", "yxwc":"否", "lxdh":"13800000000", "rzsj":"2026-10-20", "ysjj1":"糖餐", "ysjj2":"糖餐"}
// 医疗 {"ch":"501房01床", "xm":"王五", "nl":"78", "xb":"男", "zyts":"30", "zyh":"202300001", "lxdh":"13800000000", "rzsj":"2026-10-20", "jbmc":"帕金森", "zzysmc":"李四"}

const props = defineProps<{
  exists: boolean
  is_medical: boolean
  is_admitted: boolean
  data?: BedData
}>()

</script>

<template>
  <div class="bed-card">
    <template v-if="exists">
      <h3>{{ data?.ch }}</h3>
      <template v-if="is_admitted">
        <div class="person-card" v-if="is_medical">
          <h4>
            姓名:&nbsp;{{ data?.xm }}
            <span></span>
            <span class="circle"></span>
          </h4>
          <p>
            年龄:<span>{{ data?.nl }}</span>
            性别:<span>{{ data?.xb }}</span>
            住院天数:<span>{{ data?.zyts }}</span>
          </p>
          <p>住院号码:<span>{{data?.zyh}}</span></p>
          <p>入院日期:<span>{{data?.rzsj}}</span></p>
          <p>诊断名称:<span>{{data?.jbmc}}</span></p>
          <p>主治医生:<span>{{data?.zzysmc}}</span></p>
        </div>
        <div class="person-card" v-else>
          <h4>
            姓名:&nbsp;{{ data?.xm }}
            <span></span>
            <span class="circle"></span>
          </h4>
          <p>
            年龄:<span>{{ data?.nl }}</span>
            性别:<span>{{ data?.xb }}</span>
            药物委托:<span>{{ data?.ywwt }}</span>
          </p>
          <p>允许外出:<span>{{ data?.yxwc }}</span></p>
          <p>联系电话:<span>{{ data?.lxdh }}</span></p>
          <p>入住时间:<span>{{ data?.rzsj }}</span></p>
          <p>饮食禁忌:<span>{{ data?.ysjj1 }}</span></p>
          <p><span style="padding-left: 80px;">{{ data?.ysjj2 }}</span></p>
        </div>
      </template>
    </template>

    
  </div>
</template>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', Arial, sans-serif;
}

.bed-card {
    background: white;
    height: 240px;
    padding: 5px 4px;
    border: solid 1px skyblue; /*边框*/
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.bed-card:hover {
    transform: translateY(-15px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12); 
}

.bed-card h3 {
    font-size: 24px;
    margin-bottom: 2px;
    color: #1a2b3c;  
}

.person-card h4 {
    font-size: 20px;
    margin-bottom: 2px;
    color: #1a2b3c;  
}

.person-card h4 span {
  padding-left: 30px;
}

.person-card h4 .circle {
    display: inline-block; /* 使span元素可以设置宽度和高度 */
    width: 25px;          /* 设置宽度 */
    height: 18px;         /* 设置高度 */  
    border-radius: 35%;    /* 创建圆形 */
    background-color: rgba(0, 255, 0, 0.3);
}

.person-card p {
    font-size: 17px;
    color: #666;
    line-height: 1.5;  
}

.person-card p span {
    padding-right: 3px;
    color: #1a2b3c;
    font-weight: bold;  
}

</style>
