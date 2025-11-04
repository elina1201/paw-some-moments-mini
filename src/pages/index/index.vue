<template>
  <view class="index-page">
    <!-- 头部背景区域 -->
    <view class="header-bg gradient-bg" :style="{ paddingTop: statusBarHeight + 'px' }">
      <image class="header-image" src="/static/images/placeholder.svg" mode="scaleToFill"></image>
    </view>
    
    <!-- 标题区域 -->
    <view class="title-container" :style="{ paddingTop: (statusBarHeight + 40) + 'px' }">
      <text class="title">Paw-some Moments</text>
      <text class="subtitle">让每一刻都充满爱与陪伴</text>
    </view>
    
    <!-- 加载状态 -->
    <view v-if="loading" class="loading-container">
      <view class="loading-spinner"></view>
      <text class="loading-text">加载中...</text>
    </view>
    
    <!-- 错误状态 -->
    <view v-else-if="error" class="error-container">
      <image src="/static/images/error.png" class="error-icon" mode="aspectFit"></image>
      <text class="error-text">{{ error }}</text>
      <view class="retry-button" @tap="loadData">
        <text>重试</text>
      </view>
    </view>
    
    <!-- 主要内容区域 -->
    <view v-else class="content-container">
      <!-- 宠物卡片 -->
      <pet-card :pet="displayPetData" />
      
      <!-- 快捷操作 -->
      <quick-actions />
      
      <!-- 最近动态 -->
      <recent-activities :activities="displayActivitiesData" />
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { usePetStore } from '@/stores/pet';
import { useRecordStore } from '@/stores/record';
import { getStatusBarHeight } from '@/utils/system';
import PetCard from '@/components/PetCard.vue';
import QuickActions from '@/components/QuickActions.vue';
import RecentActivities from '@/components/RecentActivities.vue';

// 使用 Store
const petStore = usePetStore();
const recordStore = useRecordStore();

// 获取状态栏高度
const statusBarHeight = ref(getStatusBarHeight());

// 状态
const loading = ref(false);
const error = ref('');

// 默认模拟数据
const defaultPetData = {
  name: '球球',
  breed: '金毛寻回犬',
  age: '2岁3个月',
  weight: '25.5kg',
  avatar: '/static/images/placeholder.svg',
  status: '健康'
};

const defaultActivitiesData = [
  {
    id: 1,
    type: 'walk',
    title: '晨间散步',
    time: '今天 08:30',
    description: '和球球一起在公园散步了30分钟',
    icon: 'footprints'
  },
  {
    id: 2,
    type: 'food',
    title: '喂食',
    time: '今天 07:15',
    description: '给球球喂了250g狗粮',
    icon: 'bowl-food'
  },
  {
    id: 3,
    type: 'health',
    title: '体检',
    time: '昨天 14:00',
    description: '带球球去宠物医院进行了年度体检',
    icon: 'stethoscope'
  },
  {
    id: 4,
    type: 'play',
    title: '玩耍',
    time: '昨天 18:30',
    description: '和球球在后院玩了飞盘游戏',
    icon: 'disc'
  }
];

// 计算属性 - 显示的宠物数据（有真实数据用真实的，没有用默认的）
const displayPetData = computed(() => {
  if (petStore.currentPet) {
    return {
      name: petStore.currentPet.name,
      breed: petStore.currentPet.breed,
      age: petStore.currentPetAge,
      weight: petStore.currentPet.weight,
      avatar: petStore.currentPet.avatar,
      status: petStore.currentPet.status
    };
  }
  return defaultPetData;
});

// 计算属性 - 显示的动态数据（有真实数据用真实的，没有用默认的）
const displayActivitiesData = computed(() => {
  if (petStore.currentPet && recordStore.records.length > 0) {
    // 获取最近的记录
    const records = recordStore.recentRecords(10);
    
    // 转换为活动格式
    return records.map(record => ({
      id: record.id,
      type: record.type,
      title: getRecordTitle(record),
      time: formatRecordTime(record),
      description: getRecordDescription(record),
      icon: getRecordIcon(record.type)
    }));
  }
  return defaultActivitiesData;
});

// 获取记录标题
function getRecordTitle(record) {
  const titles = {
    feeding: '喂食',
    walking: '散步',
    bath: '洗澡',
    grooming: '美容',
    training: '训练',
    play: '玩耍'
  };
  return titles[record.type] || '活动';
}

// 格式化记录时间
function formatRecordTime(record) {
  const recordDate = new Date(`${record.date} ${record.time}`);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (recordDate.toDateString() === today.toDateString()) {
    return `今天 ${record.time}`;
  } else if (recordDate.toDateString() === yesterday.toDateString()) {
    return `昨天 ${record.time}`;
  } else {
    return `${record.date} ${record.time}`;
  }
}

// 获取记录描述
function getRecordDescription(record) {
  switch (record.type) {
    case 'feeding':
      return `喂了${record.amount}g ${record.foodType}`;
    case 'walking':
      return `在${record.location}散步了${record.duration}分钟`;
    case 'bath':
      return '给宠物洗了个舒服的澡';
    case 'grooming':
      return '完成了美容护理';
    case 'training':
      return `训练了${record.skill}`;
    case 'play':
      return `玩了${record.activity}`;
    default:
      return record.note || '完成了一项活动';
  }
}

// 获取记录图标
function getRecordIcon(type) {
  const icons = {
    feeding: 'bowl-food',
    walking: 'footprints',
    bath: 'shower',
    grooming: 'scissors',
    training: 'graduation-cap',
    play: 'disc'
  };
  return icons[type] || 'paw';
}

// 加载数据
async function loadData() {
  loading.value = true;
  error.value = '';
  
  try {
    // 尝试加载宠物信息
    await petStore.loadPets();
    
    // 如果有当前宠物，加载记录
    if (petStore.currentPet) {
      await recordStore.loadRecords(petStore.currentPet.id);
    }
    // 如果没有宠物，不报错，使用默认数据
  } catch (err) {
    console.error('加载数据失败:', err);
    error.value = '加载失败，请重试';
  } finally {
    loading.value = false;
  }
}

// 页面加载时获取数据
onMounted(() => {
  loadData();
});
</script>

<style scoped>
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
  padding: 20px 40rpx 40rpx;
  color: #fff;
  text-align: center;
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
.loading-container {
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

/* 错误状态 */
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 40rpx;
}

.error-icon {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 32rpx;
  opacity: 0.6;
}

.error-text {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 32rpx;
}

.retry-button {
  padding: 20rpx 60rpx;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  border-radius: 40rpx;
  box-shadow: 0 8rpx 16rpx rgba(255, 154, 118, 0.3);
}

.retry-button text {
  font-size: 28rpx;
  color: #fff;
  font-weight: 500;
}

.retry-button:active {
  opacity: 0.8;
  transform: scale(0.98);
}
</style>