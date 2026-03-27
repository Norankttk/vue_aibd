<template>
  <div class="loader"></div>
</template>

<style scoped>
.loader {
  width: 48px;
  height: 48px;
  margin: 20px auto;
  border: 5px solid #FFE082;
  border-bottom-color: #FFA000;
  border-radius: 50%;
  animation: rotation 1s linear infinite;
}
@keyframes rotation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>