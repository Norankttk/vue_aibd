<template>
  <div class="container">
    <h1>看图识番</h1>
    <div class="features">
      <div class="feature-item">动画识别</div>
      <div class="feature-item">图片分析</div>
      <div class="feature-item">智能检测</div>
    </div>

    <div class="upload-area" @click="triggerFileInput" @dragover.prevent="dragOver" @dragleave="dragLeave" @drop.prevent="handleDrop" :class="{ active: isDragOver }">
      <div class="upload-icon">📁</div>
      <div class="upload-text">拖拽图片到此处或点击上传</div>
      <div class="upload-hint">支持拖拽、粘贴、上传、URL输入识别</div>
      <input type="file" ref="fileInput" accept="image/*" style="display: none" @change="handleFileChange" />
    </div>

    <div class="url-input">
      <input type="text" v-model="imageUrl" placeholder="请输入图片URL" />
      <button class="btn" @click="loadFromUrl">加载</button>
    </div>

    <div class="actions">
      <button class="btn" @click="recognize" :disabled="!currentImage">开始识别</button>
      <button class="btn btn-secondary" @click="reset">重置</button>
    </div>

    <Loader v-if="loading" />

    <div class="preview-container" v-if="previewVisible">
      <h3>预览图片</h3>
      <img :src="currentImage" alt="预览图片" id="imagePreview" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import api from '@/api';
import Loader from '@/components/Loader.vue';

const router = useRouter();
const userStore = useUserStore();
const fileInput = ref(null);
const imageUrl = ref('');
const currentImage = ref(null);
const currentFile = ref(null);
const previewVisible = ref(false);
const loading = ref(false);
const isDragOver = ref(false);

// 触发文件选择
const triggerFileInput = () => fileInput.value.click();

// 处理文件选择
const handleFileChange = (e) => {
  if (e.target.files.length) {
    processFile(e.target.files[0]);
  }
};

// 处理拖拽
const dragOver = () => { isDragOver.value = true; };
const dragLeave = () => { isDragOver.value = false; };
const handleDrop = (e) => {
  isDragOver.value = false;
  if (e.dataTransfer.files.length) {
    processFile(e.dataTransfer.files[0]);
  }
};

// 处理粘贴
const onPaste = (e) => {
  if (e.clipboardData.files.length) {
    processFile(e.clipboardData.files[0]);
  }
};

// 处理图片文件
const processFile = (file) => {
  if (!file.type.match('image.*')) {
    alert('请选择图片文件');
    return;
  }
  currentFile.value = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    currentImage.value = e.target.result;
    previewVisible.value = true;
  };
  reader.readAsDataURL(file);
};

// 从URL加载
const loadFromUrl = () => {
  const url = imageUrl.value.trim();
  if (url) {
    currentImage.value = url;
    previewVisible.value = true;
    currentFile.value = null;
  } else {
    alert('请输入有效的图片URL');
  }
};

// 重置
const reset = () => {
  currentImage.value = null;
  currentFile.value = null;
  imageUrl.value = '';
  previewVisible.value = false;
  if (fileInput.value) fileInput.value.value = '';
};

// 识别
const recognize = async () => {
  if (!userStore.isLoggedIn) {
    // 未登录，显示登录模态框（通过父组件或事件总线触发，这里简化，可以直接操作store或触发全局事件）
    alert('请先登录');
    return;
  }
  if (!currentImage.value) {
    alert('请先上传或输入图片');
    return;
  }

  loading.value = true;
  const formData = new FormData();
  if (currentFile.value) {
    formData.append('image', currentFile.value);
  } else if (imageUrl.value) {
    formData.append('image_url', imageUrl.value);
  }

  try {
    const data = await api.post('/upload_image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    if (data.anime_info && data.anime_info.length > 0) {
      localStorage.setItem('anime_info', JSON.stringify(data.anime_info));
      localStorage.setItem('recommend_list', JSON.stringify(data.recommend_list || []));
      router.push('/result');
    } else {
      alert('识别完成：' + data.message);
    }
  } catch (error) {
    alert('上传失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  document.addEventListener('paste', onPaste);
});
onUnmounted(() => {
  document.removeEventListener('paste', onPaste);
});
</script>

<style scoped>
.features {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}
.feature-item {
  background-color: #FFC107;
  padding: 10px 20px;
  border-radius: 50px;
  font-size: 0.9rem;
  color: #5D4037;
  font-weight: 500;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}
.feature-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.upload-area {
  border: 2px dashed #FFE082;
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 25px;
  background-color: rgba(255, 255, 255, 0.7);
}
.upload-area:hover, .upload-area.active {
  border-color: #FFA000;
  background-color: rgba(255, 193, 7, 0.1);
  transform: translateY(-2px);
}
.upload-icon {
  font-size: 48px;
  color: #FFA000;
  margin-bottom: 15px;
}
.upload-text {
  margin-bottom: 15px;
  font-size: 1.1rem;
  font-weight: 500;
  color: #5D4037;
}
.upload-hint {
  color: #8D6E63;
  font-size: 0.9rem;
}
.url-input {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}
.url-input input {
  flex: 1;
  padding: 12px 20px;
  border: 1px solid #FFE082;
  border-radius: 8px;
  font-size: 1rem;
  background-color: rgba(255, 255, 255, 0.8);
}
.url-input input:focus {
  outline: none;
  border-color: #FFA000;
  box-shadow: 0 0 0 3px rgba(255, 193, 7, 0.3);
}
.actions {
  display: flex;
  justify-content: center;
  gap: 20px;
}
.preview-container {
  margin-top: 30px;
  text-align: center;
}
#imagePreview {
  max-width: 100%;
  max-height: 300px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #FFE082;
}
@media (max-width: 600px) {
  .url-input {
    flex-direction: column;
  }
  .actions {
    flex-direction: column;
    gap: 12px;
  }
  .btn {
    width: 100%;
  }
}
</style>