<template>
  <div v-if="visible" class="modal" @click.self="close">
    <div class="modal-content">
      <span class="close" @click="close">&times;</span>
      <h2>{{ isLogin ? '登录' : '注册' }}</h2>
      <input type="text" v-model="username" placeholder="用户名" />
      <input type="password" v-model="password" placeholder="密码" />
      <input v-if="!isLogin" type="email" v-model="email" placeholder="邮箱" />
      <button class="btn" @click="submit">{{ isLogin ? '登录' : '注册' }}</button>
      <p class="switch-mode" @click="toggleMode">
        {{ isLogin ? '没有账号？立即注册' : '已有账号？去登录' }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';
import { useUserStore } from '@/stores/user';

const props = defineProps({
  visible: Boolean,
});
const emit = defineEmits(['close', 'success']);

const userStore = useUserStore();
const isLogin = ref(true);
const username = ref('');
const password = ref('');
const email = ref('');

const toggleMode = () => {
  isLogin.value = !isLogin.value;
  username.value = '';
  password.value = '';
  email.value = '';
};

const close = () => {
  emit('close');
};

const submit = async () => {
  if (!username.value || !password.value) {
    alert('请输入用户名和密码');
    return;
  }
  if (!isLogin.value && !email.value) {
    alert('请输入邮箱');
    return;
  }

  let result;
  if (isLogin.value) {
    result = await userStore.login(username.value, password.value);
  } else {
    result = await userStore.register(username.value, password.value, email.value);
  }

  if (result.success) {
    alert(isLogin.value ? '登录成功' : '注册成功');
    emit('success');
    close();
  } else {
    alert(result.message);
  }
};
</script>

<style scoped>
.modal {
  position: fixed;
  z-index: 200;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.4);
}
.modal-content {
  background-color: #fefefe;
  margin: 15% auto;
  padding: 20px;
  width: 300px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}
.close {
  color: #aaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
  cursor: pointer;
}
.close:hover {
  color: black;
}
.modal input {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #FFE082;
  border-radius: 8px;
}
.modal button {
  width: 100%;
  margin-top: 10px;
}
.switch-mode {
  text-align: center;
  margin-top: 10px;
  cursor: pointer;
  color: #FFA000;
}
.switch-mode:hover {
  text-decoration: underline;
}
.btn {
  padding: 12px 28px;
  background-color: #FFA000;
  color: #5D4037;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}
.btn:hover {
  background-color: #FF9800;
}
</style>