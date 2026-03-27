<template>
  <nav class="navbar">
    <router-link to="/" class="logo">看图识番</router-link>
    <div class="nav-links">
      <template v-if="!userStore.isLoggedIn">
        <a href="#" @click.prevent="showModal">登录/注册</a>
      </template>
      <template v-else>
        <span class="username-display">👤 {{ userStore.username }}</span>
        <a href="#" @click.prevent="goToTopics">评论区</a>
        <a href="#" @click.prevent="logout">退出</a>
      </template>
    </div>
  </nav>
  <GlobalModal :visible="modalVisible" @close="modalVisible = false" @success="modalVisible = false" />
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import GlobalModal from './GlobalModal.vue';

const router = useRouter();
const userStore = useUserStore();
const modalVisible = ref(false);

const showModal = () => {
  modalVisible.value = true;
};

const goToTopics = () => {
  router.push('/topics');
};

const logout = () => {
  userStore.logout();
  router.push('/');
};
</script>

<style scoped>
.navbar {
  background-color: #FFC107;
  padding: 15px 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #5D4037;
  text-decoration: none;
  display: flex;
  align-items: center;
}
.logo::before {
  content: "🍥";
  margin-right: 10px;
  font-size: 1.3em;
}
.nav-links {
  display: flex;
  gap: 20px;
  margin-left: auto;
}
.nav-links a, .username-display {
  color: #5D4037;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  transition: color 0.3s;
  cursor: pointer;
}
.nav-links a:hover {
  color: #FF9800;
}
.username-display {
  cursor: default;
}
</style>