<script setup>
import {reactive,ref} from "vue";


const formData=reactive({
  "city": "",
  "budget": null,
  "days": null
})

const showCityPicker=ref(false)

const onConfirm=({ selectedOptions })=>{
  formData.city= selectedOptions[0].value
  showCityPicker.value=false
}
const onCancel=()=>{
  showCityPicker.value=false
}
const allCitys=[
  '北京', '上海', '广州', '深圳', '成都', '杭州', '西安', '重庆',
  '南京', '武汉', '苏州', '长沙', '天津', '郑州', '济南', '青岛',
  '大连', '沈阳', '哈尔滨', '长春', '福州', '厦门', '南昌', '合肥',
  '昆明', '贵阳', '南宁', '桂林', '海口', '三亚', '丽江', '大理',
  '西安', '兰州', '乌鲁木齐', '拉萨', '呼和浩特', '太原', '石家庄'
]
const columns = allCitys.map(city=>({text:city,value:city}));
</script>

<template>
  <div class="page-container">
    <van-nav-bar title="智能旅游助手"/>

  <div class="page-content">
    <van-notice-bar left-icon="volume-o" text="基于 AI 的智能旅游与行程规划系统"/>
    <div class="card" style="margin-bottom: 16px">
      <div class="section-title">
        规划你的旅程
      </div>
      <van-field
          @click="showCityPicker=true"
          v-model="formData.city"
          label="目的地"
          is-link
          readonly
          placeholder="请选择城市"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
      />
      <van-field
          v-model="formData.budget"
          label="预算(元)"
          placeholder="请输入预算"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
      />
      <van-field
          v-model="formData.days"
          label="天数"
          placeholder="请输入天数"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
      />
    </div>
    <div class="card">
      <div class="section-title">
        快捷入口
      </div>
    </div>
    <div class="card">
      <div class="section-title">
        热门目的地
      </div>
    </div>
  </div>

  <van-popup
      round
      v-model:show="showCityPicker"
      position="bottom">
    <van-picker
        title="标题"
        :columns="columns"
        @confirm="onConfirm"
        @cancel="onCancel"
    />
  </van-popup>
  </div>
</template>


<style scoped>
.page-container{
  padding: 16px;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 70px;
}
.card{
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.section-title{
  font-size: 18px;
  font-weight: 600;
  color: #323233;
  margin-bottom: 12px;
}
</style>
