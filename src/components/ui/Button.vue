<template>
  <button 
    :class="buttonClass" 
    :disabled="disabled"
    :hover-class="hoverClass"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'].includes(value)
  },
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'sm', 'lg', 'icon'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  customClass: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['click']);

const buttonClass = computed(() => {
  const baseClass = 'btn';
  const variantClass = `btn-${props.variant}`;
  const sizeClass = `btn-${props.size}`;
  const disabledClass = props.disabled ? 'btn-disabled' : '';
  
  return `${baseClass} ${variantClass} ${sizeClass} ${disabledClass} ${props.customClass}`.trim();
});

const hoverClass = computed(() => {
  return props.disabled ? '' : 'btn-hover';
});

const handleClick = (e) => {
  if (!props.disabled) {
    emit('click', e);
  }
};
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.2s;
  border: none;
}

/* Variants */
.btn-default {
  background-color: #3C7EFF;
  color: #ffffff;
}

.btn-destructive {
  background-color: #ef4444;
  color: #ffffff;
}

.btn-outline {
  background-color: transparent;
  border: 2rpx solid #e5e7eb;
  color: #333333;
}

.btn-secondary {
  background-color: #f3f4f6;
  color: #333333;
}

.btn-ghost {
  background-color: transparent;
  color: #333333;
}

.btn-link {
  background-color: transparent;
  color: #3C7EFF;
  text-decoration: underline;
}

/* Sizes */
.btn-default {
  height: 80rpx;
  padding: 0 32rpx;
}

.btn-sm {
  height: 72rpx;
  padding: 0 24rpx;
  font-size: 26rpx;
}

.btn-lg {
  height: 88rpx;
  padding: 0 64rpx;
  font-size: 32rpx;
}

.btn-icon {
  height: 80rpx;
  width: 80rpx;
  padding: 0;
}

/* Hover */
.btn-hover {
  opacity: 0.8;
}

/* Disabled */
.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
