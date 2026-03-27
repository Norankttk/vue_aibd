<template>
  <div class="container">
    <router-link to="/topics" class="back-button">≪ 返回</router-link>
    <h1>评论区</h1>

    <div class="topic-header">
      <img :src="topicInfo.cover" class="topic-cover" />
      <div class="topic-title">{{ topicInfo.title }}</div>
    </div>

    <input type="text" class="comment-input" v-model="newComment" placeholder="发表你的评论..." />
    <button class="comment-submit" @click="submitComment">发表评论</button>

    <div class="comment-list">
      <div v-for="comment in comments" :key="comment.id" class="comment-item">
        <div class="comment-header">
          <div class="comment-username">{{ comment.username }}</div>
          <div class="comment-time">{{ comment.created_at }}</div>
        </div>
        <div class="comment-text">{{ comment.text }}</div>
      </div>
    </div>

    <div class="pagination" v-if="totalPages > 1">
      <a href="#" v-for="page in totalPages" :key="page" @click.prevent="loadPage(page)" :class="{ active: page === currentPage }">{{ page }}</a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useUserStore } from '@/stores/user';
import api from '@/api';

const route = useRoute();
const userStore = useUserStore();
const topicId = ref(route.query.topic_id);
const topicInfo = ref({ title: '', cover: '' });
const comments = ref([]);
const newComment = ref('');
const currentPage = ref(1);
const totalPages = ref(1);
const commentsPerPage = 5;

const loadTopicInfo = async () => {
  try {
    const res = await api.get('/get_topic_info', { params: { topic_id: topicId.value } });
    if (res.success) {
      topicInfo.value = res.topic;
    } else {
      alert(res.message);
    }
  } catch (error) {
    console.error(error);
  }
};

const loadComments = async (page) => {
  try {
    const res = await api.get('/get_comments', {
      params: { topic_id: topicId.value, page, limit: commentsPerPage }
    });
    if (res.success) {
      comments.value = res.comments;
      totalPages.value = Math.ceil(res.total / commentsPerPage);
    } else {
      alert(res.message);
    }
  } catch (error) {
    console.error(error);
  }
};

const loadPage = (page) => {
  currentPage.value = page;
  loadComments(page);
};

const submitComment = async () => {
  if (!userStore.isLoggedIn) {
    alert('请先登录');
    return;
  }
  if (!newComment.value.trim()) {
    alert('请输入评论内容');
    return;
  }
  try {
    const res = await api.post('/add_comment', {
      topic_id: topicId.value,
      text: newComment.value,
      username: userStore.username
    });
    if (res.success) {
      newComment.value = '';
      loadComments(currentPage.value);
    } else {
      alert(res.message);
    }
  } catch (error) {
    alert('发表评论失败，请稍后重试');
  }
};

onMounted(() => {
  if (!topicId.value) {
    alert('未获取到话题 ID，请返回上一页重新进入评论区。');
    // 跳转回话题专栏
    // router.push('/topics');
  } else {
    loadTopicInfo();
    loadComments(1);
  }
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
.topic-header {
  text-align: center;
  margin-bottom: 30px;
}
.topic-cover {
  max-width: 100%;
  max-height: 300px;
  border-radius: 10px;
  margin-bottom: 15px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}
.topic-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}
.comment-input {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}
.comment-submit {
  padding: 10px 20px;
  background-color: #FFC107;
  color: #333;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
}
.comment-submit:hover {
  background-color: #FF9800;
}
.comment-list {
  margin-top: 30px;
}
.comment-item {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}
.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}
.comment-username {
  font-weight: bold;
  color: #333;
  font-size: 18px;
}
.comment-time {
  color: #888;
  font-size: 14px;
}
.comment-text {
  color: #333;
  font-size: 16px;
  line-height: 1.6;
}
.pagination {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  gap: 5px;
}
.pagination a {
  display: inline-block;
  padding: 8px 15px;
  background-color: #FFC107;
  color: #333;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
}
.pagination a.active {
  background-color: #FF9800;
}
</style>