<template>
  <view :class="['avatar', sizeClass, customClass]">
    <image 
      v-if="src && !imageError" 
      :src="src" 
      :class="['avatar-image']"
      mode="aspectFill"
      @error="handleImageError"
    />
    <view v-else :class="['avatar-fallback']">
      <slot name="fallback">
        <text>{{ fallbackText }}</text>
      </slot>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  src: {
    type: String,
    default: ''
  },
  fallbackText: {
    type: String,
    default: '?'
  },
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['sm', 'default', 'lg', 'xl'].includes(value)
  },
  customClass: {
    type: String,
    default: ''
  }
});

const imageError = ref(false);

const sizeClass = computed(() => `avatar-${props.size}`);

const handleImageError = () => {
  imageError.value = true;
};
</script>

<style scoped>
.avatar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  background-color: #f3f4f6;
}

.avatar-sm {
  width: 64rpx;
  height: 64rpx;
}

.avatar-default {
  width: 80rpx;
  height: 80rpx;
}

.avatar-lg {
  width: 120rpx;
  height: 120rpx;
}

.avatar-xl {
  width: 160rpx;
  height: 160rpx;
}

.avatar-image {
  width: 100%;
  height: 100%;
}

.avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: #e5e7eb;
  color: #666666;
  font-size: 28rpx;
  font-weight: 500;
}
</style>
