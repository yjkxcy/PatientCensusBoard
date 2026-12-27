<script setup lang="ts">
// 人员数据
type PersonData = {
  xm: string   // 姓名
  nl: string   // 年龄
  xbmc: string   // 性别
  sjhm: string  // 联系电话
  ryrq: string    // 入院日期
  hljbmc: string  // 护理级别
  ywwt?: string   // 药物委托
  yxwc?: string   // 允许外出
  ysjj1?: string  // 饮食禁忌1
  ysjj2?: string  // 饮食禁忌2
  zyts?: number    // 住院天数
  zyh?: string     // 住院号码
  jbmc?: string    // 诊断名称
  zzysmc?: string  // 主治医生
}

// 床位数据
type BedData = {
  ch: string
  person?: PersonData
}

const props = defineProps<{
  id: string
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
            姓名:&nbsp;{{ data?.person?.xm }}
            <span></span>
            <span class="circle" :class="`color-${data?.person?.hljbmc[0]}`"></span>
          </h4>
          <p>
            年龄:<span>{{ data?.person?.nl }}</span>
            性别:<span>{{ data?.person?.xbmc }}</span>
            住院天数:<span>{{ data?.person?.zyts }}</span>
          </p>
          <p>住院号码:<span>{{ data?.person?.zyh }}</span></p>
          <p>入院日期:<span>{{ data?.person?.ryrq }}</span></p>
          <p>诊断名称:<span>{{ data?.person?.jbmc }}</span></p>
          <p>主治医生:<span>{{ data?.person?.zzysmc }}</span></p>
          <p>联系电话:<span>{{ data?.person?.sjhm }}</span></p>
        </div>
        <div class="person-card" v-else>
          <h4>
            姓名:&nbsp;{{ data?.person?.xm }}
            <span></span>
            <span class="circle"></span>
          </h4>
          <p>
            年龄:<span>{{ data?.person?.nl }}</span>
            性别:<span>{{ data?.person?.xbmc }}</span>
            药物委托:<span>{{ data?.person?.ywwt }}</span>
          </p>
          <p>允许外出:<span>{{ data?.person?.yxwc }}</span></p>
          <p>联系电话:<span>{{ data?.person?.sjhm }}</span></p>
          <p>入住日期:<span>{{ data?.person?.ryrq }}</span></p>
          <p>饮食禁忌:<span>{{ data?.person?.ysjj1 }}</span></p>
          <p><span style="padding-left: 75px;">{{ data?.person?.ysjj2 }}</span></p>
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
  border: solid 1px skyblue;
  /*边框*/
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.bed-card:hover {
  transform: translateY(-5px);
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
  display: inline-block;
  /* 使span元素可以设置宽度和高度 */
  width: 25px;
  /* 设置宽度 */
  height: 18px;
  /* 设置高度 */
  border-radius: 35%;
  /* 创建圆形 */
  /* background-color: rgba(0, 255, 0, 0.3); */
}

/* 护理级别颜色 */
.person-card h4 .color-Ⅰ {
    background-color: rgba(255, 0, 0, 0.6); 
} 

.person-card h4 .color-Ⅱ {
    background-color: rgba(255, 255, 0, 0.6); 
} 

.person-card h4 .color-Ⅲ {
    background-color: rgba(0, 128, 0, 0.6); 
}

.person-card p {
  font-size: 17px;
  color: #666;
  line-height: 1.5;
}

.person-card p span {
  padding-left: 3px;
  color: #1a2b3c;
  font-weight: bold;
}


</style>
