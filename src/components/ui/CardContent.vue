<template>
  <view :class="['card-content', customClass]">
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
.card-content {
  padding: 48rpx;
  padding-top: 0;
}
</style>
