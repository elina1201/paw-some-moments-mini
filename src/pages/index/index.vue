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
      <!-- 宠物卡片 -->
      <pet-card :pet="pet" />
      
      <!-- 快捷操作 -->
      <quick-actions />
      
      <!-- 最近动态 -->
      <recent-activities :activities="recentActivities" />
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import PetCard from '@/components/PetCard.vue';
import QuickActions from '@/components/QuickActions.vue';
import RecentActivities from '@/components/RecentActivities.vue';

// 宠物数据
const pet = ref({
  name: '球球',
  breed: '金毛寻回犬',
  age: '2岁3个月',
  weight: '25.5kg',
  avatar: '/static/images/pet-avatar.jpg',
  status: '健康'
});

// 最近动态数据
const recentActivities = ref([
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
]);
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
</style>