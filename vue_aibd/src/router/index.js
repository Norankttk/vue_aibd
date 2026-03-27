import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Result from '@/views/Result.vue';
import Recommend from '@/views/Recommend.vue';
import Topics from '@/views/Topics.vue';
import Comment from '@/views/Comment.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/result', name: 'Result', component: Result },
  { path: '/recommend', name: 'Recommend', component: Recommend },
  { path: '/topics', name: 'Topics', component: Topics },
  { path: '/comment', name: 'Comment', component: Comment },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;