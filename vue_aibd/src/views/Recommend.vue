<template>
  <div class="container">
    <router-link to="/result" class="back-button">≪ 返回识别结果</router-link>
    <h1>相似角色推荐</h1>
    <div v-if="loading">加载中...</div>
    <div v-else-if="recommendList.length === 0">无推荐结果</div>
    <div v-else>
      <div v-for="item in recommendList" :key="item.Character" class="card">
        <img :src="item.Picture" alt="角色头像" />
        <div class="card-info">
          <div>角色：{{ item.Character || '未知' }}</div>
          <div>作品：{{ item.AnimeName || '未知' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const recommendList = ref([]);
const loading = ref(true);

onMounted(() => {
  const data = localStorage.getItem('recommend_list');
  if (data) {
    try {
      recommendList.value = JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
  }
  loading.value = false;
});
</script>

<style scoped>
.container {
  max-width: 900px;
}
.back-button {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  color: #FFC107;
  text-decoration: none;
  margin-bottom: 20px;
}
.back-button:hover {
  color: #FF9800;
}
.card {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.85);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 20px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}
.card img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 10px;
  margin-right: 20px;
  border: 2px solid #ccc;
}
.card-info {
  font-size: 18px;
  color: #333;
}
.card-info div {
  margin-bottom: 10px;
}
</style>