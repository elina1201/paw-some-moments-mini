
<template>
  <view class="pet-card card">
    <view class="pet-card-header">
      <view class="pet-info">
        <view class="avatar">
          <image :src="pet.avatar" mode="aspectFill"></image>
        </view>
        <view class="pet-details">
          <text class="pet-name">{{ pet.name }}</text>
          <text class="pet-breed">{{ pet.breed }}</text>
        </view>
      </view>
      <view class="pet-status">
        <view class="badge" :class="statusClass">{{ pet.status }}</view>
      </view>
    </view>
    
    <view class="pet-card-body">
      <view class="pet-stat">
        <view class="stat-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <view class="stat-info">
          <text class="stat-label">年龄</text>
          <text class="stat-value">{{ pet.age }}</text>
        </view>
      </view>
      
      <view class="pet-stat">
        <view class="stat-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <view class="stat-info">
          <text class="stat-label">体重</text>
          <text class="stat-value">{{ pet.weight }}</text>
        </view>
      </view>
      
      <view class="pet-stat">
        <view class="stat-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <view class="stat-info">
          <text class="stat-label">健康</text>
          <text class="stat-value">良好</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue';

// 定义props
const props = defineProps({
  pet: {
    type: Object,
    required: true
  }
});

// 根据宠物状态计算徽章样式
const statusClass = computed(() => {
  switch (props.pet.status.toLowerCase()) {
    case '健康':
      return 'status-healthy';
    case '生病':
      return 'status-sick';
    case '恢复中':
      return 'status-recovering';
    default:
      return 'status-healthy';
  }
});
</script>

<style>
.pet-card {
  border-radius: 16rpx;
  overflow: hidden;
  margin-bottom: 30rpx;
}

.pet-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #f0f0f0;
}

.pet-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 16rpx;
}

.avatar image {
  width: 100%;
  height: 100%;
}

.pet-details {
  display: flex;
  flex-direction: column;
}

.pet-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.pet-breed {
  font-size: 24rpx;
  color: #666;
}

.pet-status .badge {
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
}

.status-healthy {
  background-color: #e6f7ee;
  color: #10b981;
}

.status-sick {
  background-color: #fee2e2;
  color: #ef4444;
}

.status-recovering {
  background-color: #fef3c7;
  color: #f59e0b;
}

.pet-card-body {
  display: flex;
  justify-content: space-between;
  padding-top: 20rpx;
}

.pet-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.stat-icon {
  width: 48rpx;
  height: 48rpx;
  margin-bottom: 8rpx;
}

.stat-icon image {
  width: 100%;
  height: 100%;
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 4rpx;
}

.stat-value {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}
</style>