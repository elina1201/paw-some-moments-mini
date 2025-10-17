<template>
  <input
    :class="['input', customClass]"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :maxlength="maxlength"
    :focus="focus"
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
    @confirm="handleConfirm"
  />
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'number', 'idcard', 'digit', 'tel', 'safe-password', 'nickname'].includes(value)
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  maxlength: {
    type: Number,
    default: 140
  },
  focus: {
    type: Boolean,
    default: false
  },
  customClass: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'blur', 'focus', 'confirm']);

const handleInput = (e) => {
  emit('update:modelValue', e.detail.value);
};

const handleBlur = (e) => {
  emit('blur', e);
};

const handleFocus = (e) => {
  emit('focus', e);
};

const handleConfirm = (e) => {
  emit('confirm', e);
};
</script>

<style scoped>
.input {
  display: flex;
  width: 100%;
  height: 80rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  background-color: #ffffff;
  border: 2rpx solid #e5e7eb;
  border-radius: 8rpx;
  color: #333333;
  box-sizing: border-box;
}

.input:focus {
  border-color: #3C7EFF;
  outline: none;
}

.input:disabled {
  background-color: #f3f4f6;
  color: #999999;
  cursor: not-allowed;
}

.input::placeholder {
  color: #999999;
}
</style>
