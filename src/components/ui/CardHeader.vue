<template>
  <view :class="['card-header', customClass]">
    <slot></slot>
  </view>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: ''
  }
});
</script>

<style scoped>
.card-header {
  display: flex;
  flex-direction: column;
  padding: 48rpx;
}
</style>
