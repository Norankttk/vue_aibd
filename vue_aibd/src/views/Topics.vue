<template>
  <div class="container">
    <router-link to="/" class="back-button">≪ 返回</router-link>
    <h1>话题专栏</h1>
    <div v-if="loading">加载中...</div>
    <div v-else>
      <div v-for="topic in topics" :key="topic.id" class="topic-item">
        <img :src="topic.cover" class="topic-cover" @click="goToComment(topic.id)" />
        <div>
          <div class="topic-title" @click="goToComment(topic.id)">{{ topic.title }}</div>
          <div class="topic-info">发布者: {{ topic.username }} | 发布时间: {{ topic.created_at }}</div>
        </div>
      </div>
    </div>
    <div class="pagination" v-if="totalPages > 1">
      <a href="#" v-for="page in totalPages" :key="page" @click.prevent="loadPage(page)" :class="{ active: page === currentPage }">{{ page }}</a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api';

const router = useRouter();
const topics = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);
const loading = ref(true);

const loadPage = async (page) => {
  currentPage.value = page;
  loading.value = true;
  try {
    const res = await api.get('/get_topics', { params: { page, limit: 5 } });
    if (res.success) {
      topics.value = res.topics;
      totalPages.value = Math.ceil(res.total / 5);
    } else {
      alert(res.message);
    }
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const goToComment = (topicId) => {
  router.push({ path: '/comment', query: { topic_id: topicId } });
};

onMounted(() => {
  loadPage(1);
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
.topic-item {
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  cursor: pointer;
}
.topic-cover {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 10px;
  margin-right: 20px;
}
.topic-title {
  font-weight: bold;
  margin-bottom: 5px;
  cursor: pointer;
}
.topic-info {
  color: #888;
}
.pagination {
  margin-top: 20px;
  text-align: center;
}
.pagination a {
  display: inline-block;
  padding: 5px 10px;
  background-color: #FFC107;
  color: #333;
  border-radius: 5px;
  text-decoration: none;
  margin: 0 5px;
}
.pagination a.active {
  background-color: #FF9800;
}
</style>