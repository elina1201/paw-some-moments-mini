<template>
  <label :class="['label', customClass]">
    <slot></slot>
  </label>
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
.label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  line-height: 1;
  margin-bottom: 16rpx;
  display: block;
}
</style>
