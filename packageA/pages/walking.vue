<template>
  <view class="walking-page">
    <view class="page-header">
      <text class="page-title">散步记录</text>
    </view>
    
    <view class="content">
      <!-- 开始散步按钮 -->
      <view class="start-button card" @tap="toggleWalking">
        <view class="start-icon" :class="{ active: isWalking }">
          <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
        </view>
        <text class="start-text">{{ isWalking ? '结束散步' : '开始散步' }}</text>
      </view>
      
      <!-- 当前散步信息 -->
      <view v-if="isWalking" class="current-walk card">
        <text class="current-title">散步中...</text>
        <view class="timer">
          <text class="timer-text">{{ formatTime(walkingTime) }}</text>
        </view>
        <view class="current-stats">
          <view class="current-stat">
            <text class="current-stat-label">预计距离</text>
            <text class="current-stat-value">{{ (walkingTime / 60 * 0.08).toFixed(2) }}km</text>
          </view>
        </view>
      </view>
      
      <!-- 本周统计 -->
      <view class="stats-card card">
        <text class="stats-title">本周统计</text>
        <view class="stats-content">
          <view class="stat-item">
            <text class="stat-value">{{ weeklyWalks }}</text>
            <text class="stat-label">次数</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">{{ weeklyDuration }}</text>
            <text class="stat-label">分钟</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">{{ weeklyDistance }}</text>
            <text class="stat-label">公里</text>
          </view>
        </view>
      </view>
      
      <!-- 散步记录列表 -->
      <view class="records-section">
        <text class="section-title">历史记录</text>
        <view class="records-list">
          <view 
            v-for="record in walkingRecords" 
            :key="record.id" 
            class="record-item card"
          >
            <view class="record-icon">
              <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
            </view>
            <view class="record-content">
              <text class="record-title">{{ record.location }}</text>
              <text class="record-detail">{{ record.duration }}分钟 · {{ record.distance }}km</text>
              <text class="record-time">{{ record.time }}</text>
            </view>
            <view class="record-action" @tap="deleteRecord(record.id)">
              <text class="delete-text">删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue';

const isWalking = ref(false);
const walkingTime = ref(0);
let timer = null;

const walkingRecords = ref([
  {
    id: 1,
    location: '公园散步',
    duration: 30,
    distance: 2.4,
    time: '今天 08:30'
  },
  {
    id: 2,
    location: '小区遛弯',
    duration: 20,
    distance: 1.6,
    time: '昨天 18:00'
  },
  {
    id: 3,
    location: '河边散步',
    duration: 45,
    distance: 3.6,
    time: '昨天 07:00'
  }
]);

const weeklyWalks = computed(() => walkingRecords.value.length);
const weeklyDuration = computed(() => 
  walkingRecords.value.reduce((sum, r) => sum + r.duration, 0)
);
const weeklyDistance = computed(() => 
  walkingRecords.value.reduce((sum, r) => sum + r.distance, 0).toFixed(1)
);

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const toggleWalking = () => {
  if (isWalking.value) {
    // 结束散步
    clearInterval(timer);
    
    if (walkingTime.value > 0) {
      const duration = Math.floor(walkingTime.value / 60);
      const distance = (duration * 0.08).toFixed(1);
      const now = new Date();
      const timeStr = `今天 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      walkingRecords.value.unshift({
        id: Date.now(),
        location: '散步',
        duration: duration,
        distance: parseFloat(distance),
        time: timeStr
      });
      
      uni.showToast({
        title: '散步记录已保存',
        icon: 'success'
      });
    }
    
    walkingTime.value = 0;
    isWalking.value = false;
  } else {
    // 开始散步
    isWalking.value = true;
    timer = setInterval(() => {
      walkingTime.value++;
    }, 1000);
  }
};

const deleteRecord = (id) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这条记录吗？',
    success: (res) => {
      if (res.confirm) {
        const index = walkingRecords.value.findIndex(r => r.id === id);
        if (index > -1) {
          walkingRecords.value.splice(index, 1);
          uni.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    }
  });
};

onUnmounted(() => {
  if (timer) {
    clearInterval(timer);
  }
});
</script>

<style scoped>
.walking-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-header {
  background: linear-gradient(135deg, #ff9a76 0%, #fad390 100%);
  padding: 100rpx 40rpx 40rpx;
  color: #fff;
}

.page-title {
  font-size: 48rpx;
  font-weight: bold;
}

.content {
  padding: 20rpx;
}

.card {
  background: #fcf2dc;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.start-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32rpx;
  margin-bottom: 20rpx;
}

.start-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  transition: all 0.3s;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
}

.start-icon.active {
  background: linear-gradient(135deg, #ff7979 0%, #ff6b6b 100%);
  animation: pulse 1.5s infinite;
  box-shadow: 0 8rpx 24rpx rgba(255, 121, 121, 0.5);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.start-icon image {
  width: 36rpx;
  height: 36rpx;
}

.start-text {
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}

.current-walk {
  padding: 32rpx;
  margin-bottom: 20rpx;
  text-align: center;
}

.current-title {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 16rpx;
  display: block;
}

.timer {
  margin: 24rpx 0;
}

.timer-text {
  font-size: 72rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.current-stats {
  margin-top: 24rpx;
}

.current-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.current-stat-label {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 8rpx;
}

.current-stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.stats-card {
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.stats-title {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 16rpx;
  display: block;
}

.stats-content {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 48rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.stat-divider {
  width: 2rpx;
  height: 80rpx;
  background-color: #eee;
}

.records-section {
  margin-top: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.record-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
}

.record-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 18rpx;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

.record-icon image {
  width: 36rpx;
  height: 36rpx;
}

.record-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.record-title {
  font-size: 30rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 8rpx;
}

.record-detail {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 4rpx;
}

.record-time {
  font-size: 24rpx;
  color: #999;
}

.record-action {
  padding: 8rpx 16rpx;
}

.delete-text {
  font-size: 24rpx;
  color: #ff4d4f;
}
</style>
