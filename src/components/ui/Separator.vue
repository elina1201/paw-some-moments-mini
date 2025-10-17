<template>
  <view :class="separatorClass"></view>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  orientation: {
    type: String,
    default: 'horizontal',
    validator: (value) => ['horizontal', 'vertical'].includes(value)
  },
  customClass: {
    type: String,
    default: ''
  }
});

const separatorClass = computed(() => {
  const baseClass = 'separator';
  const orientationClass = `separator-${props.orientation}`;
  
  return `${baseClass} ${orientationClass} ${props.customClass}`.trim();
});
</script>

<style scoped>
.separator {
  background-color: #e5e7eb;
  flex-shrink: 0;
}

.separator-horizontal {
  height: 2rpx;
  width: 100%;
}

.separator-vertical {
  width: 2rpx;
  height: 100%;
}
</style>
