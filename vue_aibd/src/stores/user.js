import { defineStore } from 'pinia';
import api from '@/api';

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    username: localStorage.getItem('username') || '',
    email: localStorage.getItem('email') || '',
    avatar: localStorage.getItem('avatar') || '',
    role: localStorage.getItem('role') || 0,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    async login(username, password) {
      try {
        const res = await api.post('/login', { username, password });
        if (res.success) {
          this.token = res.token;
          this.username = res.username;
          this.email = res.email;
          this.avatar = res.avatar_url;
          this.role = res.role;
          localStorage.setItem('token', res.token);
          localStorage.setItem('username', res.username);
          localStorage.setItem('email', res.email);
          localStorage.setItem('avatar', res.avatar_url);
          localStorage.setItem('role', res.role);
          return { success: true };
        }
        return { success: false, message: res.message };
      } catch (error) {
        return { success: false, message: '网络错误' };
      }
    },
    async register(username, password, email) {
      try {
        const res = await api.post('/register', { username, password, email });
        if (res.success) {
          // 注册成功后自动登录
          return await this.login(username, password);
        }
        return { success: false, message: res.message };
      } catch (error) {
        return { success: false, message: '网络错误' };
      }
    },
    logout() {
      this.token = '';
      this.username = '';
      this.email = '';
      this.avatar = '';
      this.role = 0;
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      localStorage.removeItem('email');
      localStorage.removeItem('avatar');
      localStorage.removeItem('role');
    },
  },
});