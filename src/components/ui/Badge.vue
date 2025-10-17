<template>
  <view :class="badgeClass">
    <slot></slot>
  </view>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'secondary', 'destructive', 'outline', 'success', 'warning'].includes(value)
  },
  customClass: {
    type: String,
    default: ''
  }
});

const badgeClass = computed(() => {
  const baseClass = 'badge';
  const variantClass = `badge-${props.variant}`;
  
  return `${baseClass} ${variantClass} ${props.customClass}`.trim();
});
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  padding: 4rpx 20rpx;
  font-size: 24rpx;
  font-weight: 600;
  border: 2rpx solid transparent;
}

.badge-default {
  background-color: #3C7EFF;
  color: #ffffff;
}

.badge-secondary {
  background-color: #f3f4f6;
  color: #333333;
}

.badge-destructive {
  background-color: #ef4444;
  color: #ffffff;
}

.badge-outline {
  background-color: transparent;
  border-color: #e5e7eb;
  color: #333333;
}

.badge-success {
  background-color: #10b981;
  color: #ffffff;
}

.badge-warning {
  background-color: #f59e0b;
  color: #ffffff;
}
</style>
