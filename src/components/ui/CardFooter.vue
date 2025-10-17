<template>
  <view :class="['card-footer', customClass]">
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
.card-footer {
  display: flex;
  align-items: center;
  padding: 48rpx;
  padding-top: 0;
}
</style>
