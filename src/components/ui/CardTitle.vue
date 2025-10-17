<template>
  <view :class="['card-title', customClass]">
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
.card-title {
  font-size: 36rpx;
  font-weight: 600;
  line-height: 1.2;
  color: #333333;
}
</style>
