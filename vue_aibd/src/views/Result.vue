<template>
  <div class="container">
    <router-link to="/" class="back-button">≪ 返回</router-link>
    <h1>识别结果</h1>

    <div class="character-info">
      <img :src="anime.Picture" alt="角色头像" />
      <div class="info-text">
        <div>角色：{{ anime.Character || '未知' }}</div>
        <div>动画：{{ anime.AnimeName || '未知' }}</div>
      </div>
    </div>

    <div class="table-box">
      <table>
        <thead>
          <tr><th colspan="2">资源链接</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>人物介绍</td>
            <td><a :href="anime.AnimeDescription" target="_blank">{{ anime.Character }}--角色介绍</a></td>
          </tr>
          <tr>
            <td>番剧链接</td>
            <td><a :href="anime.WatchLink" target="_blank">{{ anime.AnimeName }}--bilibili观看链接</a></td>
          </tr>
        </tbody>
      </table>
    </div>

    <button class="recommend-btn" @click="goToRecommend">点击查看相似推荐</button>
    <button class="upload-to-comment-btn" @click="uploadToComment">不满意结果？点此上传至评论区</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import api from '@/api';

const router = useRouter();
const userStore = useUserStore();
const anime = ref({});

onMounted(() => {
  const stored = localStorage.getItem('anime_info');
  if (stored) {
    try {
      const info = JSON.parse(stored);
      anime.value = info[0] || {};
    } catch (e) {
      console.error(e);
    }
  } else {
    router.push('/');
  }
});

const goToRecommend = () => {
  router.push('/recommend');
};

const uploadToComment = async () => {
  if (!userStore.isLoggedIn) {
    alert('请先登录');
    return;
  }
  try {
    const res = await api.post('/add_topic', { username: userStore.username });
    if (res.success) {
      alert(res.message);
      router.push('/topics');
    } else {
      alert(res.message);
    }
  } catch (error) {
    alert('上传失败，请稍后重试');
  }
};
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
  transition: color 0.3s;
}
.back-button:hover {
  color: #FF9800;
}
.character-info {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 25px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}
.character-info img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  margin-right: 20px;
  border: 2px solid #ccc;
}
.info-text {
  font-size: 18px;
  color: #333;
}
.info-text div {
  margin-bottom: 10px;
}
.table-box {
  background-color: rgba(240, 248, 255, 0.85);
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.1);
}
table {
  width: 100%;
  border-collapse: collapse;
}
th {
  background-color: #FFC107;
  color: white;
  padding: 12px;
  font-size: 16px;
}
td {
  padding: 12px;
  border: 1px solid #aaa;
  font-size: 15px;
  text-align: center;
  background-color: #f8faff;
}
a {
  color: #FFC107;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
.recommend-btn, .upload-to-comment-btn {
  display: block;
  margin: 30px auto 10px;
  padding: 12px 36px;
  background-color: #f4a261;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.3s;
}
.recommend-btn:hover, .upload-to-comment-btn:hover {
  background-color: #e76f51;
}
.upload-to-comment-btn {
  margin-top: 10px;
}
</style>