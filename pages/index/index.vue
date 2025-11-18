<template>
  <view class="index-page">
    <!-- 头部背景区域 -->
    <view class="header-bg gradient-bg">
      <image class="header-image" src="/static/images/header-pattern.png" mode="scaleToFill"></image>
    </view>

    <!-- 标题区域 -->
    <view class="title-container">
      <text class="title">Paw-some Moments</text>
      <text class="subtitle">让每一刻都充满爱与陪伴</text>
    </view>

    <!-- 主要内容区域 -->
    <view class="content-container">
      <!-- 加载状态 -->
      <view v-if="petStore.loading || recordStore.loading" class="loading-state">
        <view class="loading-spinner"></view>
        <text class="loading-text">加载中...</text>
      </view>

      <!-- 内容区域 -->
      <view v-else-if="pet">
        <!-- 宠物卡片 -->
        <pet-card :pet="pet" />

        <!-- 快捷操作 -->
        <quick-actions />

        <!-- 最近动态 -->
        <recent-activities :activities="recentActivities" />
      </view>

      <!-- 空状态 -->
      <view v-else class="empty-state">
        <image src="/static/images/error.svg" class="empty-icon" mode="aspectFit"></image>
        <text class="empty-text">还没有添加宠物</text>
        <text class="empty-hint">点击下方"+"按钮添加你的第一个宠物吧</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { usePetStore } from '@/stores/pet-api';
import { useRecordStore } from '@/stores/record-api';
import PetCard from '@/components/PetCard.vue';
import QuickActions from '@/components/QuickActions.vue';
import RecentActivities from '@/components/RecentActivities.vue';

// 使用 Store
const petStore = usePetStore();
const recordStore = useRecordStore();

// 计算属性 - 当前宠物数据
const pet = computed(() => {
  const currentPet = petStore.currentPet;
  if (!currentPet) return null;
  
  return {
    name: currentPet.name,
    breed: currentPet.breed,
    age: currentPet.age,
    weight: currentPet.weight,
    avatar: currentPet.avatar || '/static/images/pet-avatar.jpg',
    status: currentPet.status || '健康'
  };
});

// 计算属性 - 最近动态数据
const recentActivities = computed(() => {
  if (!petStore.currentPet) return [];
  
  const records = recordStore.getRecordsByPetId(petStore.currentPet.id);
  return records.slice(0, 4).map(record => {
    const activityMap = {
      feeding: { icon: 'bowl-food', title: '喂食' },
      walking: { icon: 'footprints', title: '散步' },
      bathing: { icon: 'bath', title: '洗澡' },
      grooming: { icon: 'scissors', title: '美容' },
      training: { icon: 'graduation-cap', title: '训练' },
      play: { icon: 'disc', title: '玩耍' }
    };
    
    const activity = activityMap[record.type] || { icon: 'paw', title: '活动' };
    
    return {
      id: record.id,
      type: record.type,
      title: activity.title,
      time: `${record.date} ${record.time}`,
      description: record.note || `${activity.title}了${record.duration || record.amount || ''}${record.unit || ''}`,
      icon: activity.icon
    };
  });
});

// 加载数据
const loadData = async () => {
  await petStore.loadPets();
  if (petStore.currentPet) {
    await recordStore.loadRecords(petStore.currentPet.id);
  }
};

// 页面加载时获取数据
onMounted(() => {
  loadData();
});
</script>

<style>
.index-page {
  min-height: 100vh;
  position: relative;
}

.header-bg {
  height: 260rpx;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  overflow: hidden;
}

.header-image {
  width: 100%;
  height: 100%;
  opacity: 0.2;
}

.title-container {
  padding: 120rpx 40rpx 40rpx;
  color: #fff;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.subtitle {
  font-size: 28rpx;
  opacity: 0.9;
}

.content-container {
  padding: 20rpx;
  margin-top: 40rpx;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 40rpx;
}

.loading-spinner {
  width: 80rpx;
  height: 80rpx;
  border: 6rpx solid rgba(255, 154, 118, 0.2);
  border-top-color: #ff9a76;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-top: 24rpx;
  font-size: 28rpx;
  color: #666;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 40rpx;
}

.empty-icon {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 32rpx;
  opacity: 0.5;
}

.empty-text {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 16rpx;
  font-weight: 500;
}

.empty-hint {
  font-size: 26rpx;
  color: #999;
  text-align: center;
}
</style>