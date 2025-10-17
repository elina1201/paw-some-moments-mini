<template>
  <view :class="['card-description', customClass]">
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
.card-description {
  font-size: 28rpx;
  color: #999999;
  margin-top: 8rpx;
}
</style>
