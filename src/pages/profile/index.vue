<template>
  <view class="profile-page">
    <!-- 头部 -->
    <view class="header">
      <!-- 状态栏占位 -->
      <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
      
      <view class="header-content">
        <view class="header-left">
          <!-- <view class="back-button" @tap="navigateBack">
            <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
          </view> -->
          <text class="header-title">我的</text>
        </view>
        <!-- <view class="settings-button" @tap="openSettings">
          <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
        </view> -->
      </view>
    </view>

    <view class="content-container">
      <!-- 宠物信息卡片 -->
      <view class="pet-info-card">
        <view class="pet-header">
          <view class="avatar-container">
            <view class="avatar">
              <image :src="petInfo.avatar" :alt="petInfo.name" mode="aspectFill"></image>
            </view>
            <view class="camera-button" @tap="changePetAvatar">
              <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
            </view>
          </view>
          <view class="pet-basic-info">
            <view class="pet-name-row">
              <text class="pet-name">{{ petInfo.name }}</text>
              <view class="gender-badge">{{ petInfo.gender === "公" ? "♂" : "♀" }}</view>
              <image src="/static/images/pet-avatar.jpg" mode="aspectFit" class="crown-icon"></image>
            </view>
            <text class="pet-breed">{{ petInfo.breed }}</text>
            <view class="personality-tags">
              <view v-for="trait in petInfo.personality" :key="trait" class="personality-tag">
                {{ trait }}
              </view>
            </view>
          </view>
        </view>

        <view class="pet-details">
          <view class="details-column">
            <view class="detail-row">
              <text class="detail-label">年龄:</text>
              <text class="detail-value">{{ calculateAge(petInfo.birthday) }}</text>
            </view>
            <view class="detail-row">
              <text class="detail-label">体重:</text>
              <text class="detail-value">{{ petInfo.weight }}</text>
            </view>
          </view>
          <view class="details-column">
            <view class="detail-row">
              <text class="detail-label">领养日:</text>
              <text class="detail-value">{{ petInfo.adoptDate }}</text>
            </view>
            <view class="detail-row">
              <text class="detail-label">位置:</text>
              <text class="detail-value">{{ petInfo.location }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 统计数据 -->
      <view class="stats-card card">
        <view class="card-header">
          <text class="card-title">我的成就</text>
        </view>
        <view class="card-content">
          <view class="stats-grid">
            <view class="stat-item">
              <text class="stat-value primary-color">{{ userStats.totalDiaries }}</text>
              <text class="stat-label">日记</text>
            </view>
            <view class="stat-item">
              <text class="stat-value">{{ userStats.totalPhotos }}</text>
              <text class="stat-label">照片</text>
            </view>
            <view class="stat-item">
              <text class="stat-value">{{ userStats.daysWithPet }}</text>
              <text class="stat-label">陪伴天数</text>
            </view>
            <view class="stat-item">
              <text class="stat-value primary-color">{{ userStats.likesReceived }}</text>
              <text class="stat-label">获赞</text>
            </view>
          </view>

          <view class="achievements-list">
            <view v-for="(achievement, index) in achievements" :key="index" class="achievement-item">
              <view class="achievement-icon">
                <image :src="getAchievementIcon(index)" mode="aspectFit"></image>
              </view>
              <view class="achievement-info">
                <text class="achievement-title">{{ achievement.title }}</text>
                <text class="achievement-desc">{{ achievement.desc }}</text>
              </view>
              <!-- <image src="/static/images/pet-avatar.jpg" mode="aspectFit" class="star-icon"></image> -->
            </view>
          </view>
        </view>
      </view>

      <!-- 会员卡片 -->
      <view class="membership-card">
        <view class="membership-header">
          <view class="membership-title-container">
            <image src="/static/icons/huiyuan.png" mode="aspectFit" class="membership-icon"></image>
            <view class="membership-title">
              <text class="title-text">升级为高级会员</text>
              <text class="subtitle-text">解锁更多精彩功能</text>
            </view>
          </view>
          <!-- <image src="/static/images/pet-avatar.jpg" mode="aspectFit" class="gift-icon"></image> -->
        </view>
        <view class="upgrade-button" @tap="upgradeMembership">
          立即升级
        </view>
      </view>

      <!-- 设置菜单 -->
      <view class="settings-card card">
        <view class="card-header">
          <text class="card-title">设置</text>
        </view>
        <view class="menu-list">
          <view v-for="(item, index) in menuItems" :key="index" class="menu-item" @tap="item.action">
            <view class="menu-icon">
              <image :src="getMenuIcon(index)" mode="aspectFit"></image>
            </view>
            <view class="menu-info">
              <text class="menu-title">{{ item.title }}</text>
              <text class="menu-subtitle">{{ item.subtitle }}</text>
            </view>
            <image src="/static/icons/bianji.png" mode="aspectFit" class="chevron-icon"></image>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getStatusBarHeight } from '@/utils/system';

// 获取状态栏高度
const statusBarHeight = ref(getStatusBarHeight());

// 宠物信息
const petInfo = reactive({
  name: "球球",
  avatar: "/static/images/pet-avatar.jpg",
  breed: "金毛寻回犬",
  gender: "公",
  birthday: "2022-03-15",
  weight: "4.2kg",
  adoptDate: "2022-04-01",
  personality: ["活泼", "粘人", "贪吃"],
  location: "北京市朝阳区"
});

// 页面显示时加载数据
onShow(() => {
  loadPetInfo();
});

// 加载宠物信息
const loadPetInfo = () => {
  try {
    const petInfoStr = uni.getStorageSync('petInfo');
    if (petInfoStr) {
      const savedInfo = JSON.parse(petInfoStr);
      Object.assign(petInfo, savedInfo);
    }
  } catch (e) {
    console.error('加载宠物信息失败:', e);
  }
};

// 用户统计数据
const userStats = reactive({
  totalDiaries: 128,
  totalPhotos: 256,
  daysWithPet: 523,
  likesReceived: 1280
});

// 成就列表
const achievements = [
  { title: "日记达人", desc: "连续记录30天" },
  { title: "摄影师", desc: "上传100张照片" },
  { title: "人气王", desc: "获得1000个赞" }
];

// 菜单项
const menuItems = [
  {
    title: "编辑宠物信息",
    subtitle: "修改头像、昵称等基本信息",
    action: () => editPetInfo()
  },
  {
    title: "纪念日管理",
    subtitle: "设置生日、领养日等重要日期",
    action: () => showToast("纪念日管理")
  },
  {
    title: "提醒设置",
    subtitle: "疫苗、驱虫、体检提醒",
    action: () => showToast("提醒设置")
  },
  {
    title: "主题设置",
    subtitle: "选择你喜欢的界面主题",
    action: () => showToast("主题设置")
  },
  {
    title: "隐私设置",
    subtitle: "管理分享和隐私选项",
    action: () => showToast("隐私设置")
  },
  {
    title: "分享推荐",
    subtitle: "邀请朋友一起记录宠物生活",
    action: () => showToast("分享推荐")
  }
];

// 计算宠物年龄
const calculateAge = (birthday) => {
  const birth = new Date(birthday);
  const today = new Date();
  const age = today.getFullYear() - birth.getFullYear();
  const months = today.getMonth() - birth.getMonth();
  return months < 0 ? `${age - 1}岁${12 + months}个月` : `${age}岁${months}个月`;
};

// 获取成就图标
const getAchievementIcon = (index) => {
  return `/static/images/pet-avatar.jpg`;
};

// 获取菜单图标
const getMenuIcon = (index) => {
  return `/static/images/pet-avatar.jpg`;
};

// 导航方法
const navigateBack = () => {
  uni.navigateBack();
};

// 打开设置
const openSettings = () => {
  showToast("打开设置");
};

// 更换宠物头像
const changePetAvatar = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      petInfo.avatar = res.tempFilePaths[0];
    }
  });
};

// 升级会员
const upgradeMembership = () => {
  showToast("升级会员");
};

// 编辑宠物信息
const editPetInfo = () => {
  // 保存当前宠物信息到本地存储
  uni.setStorageSync('petInfo', JSON.stringify(petInfo));
  // 跳转到编辑页面
  uni.navigateTo({
    url: '/pages/profile/edit'
  });
};

// 显示提示
const showToast = (message) => {
  uni.showToast({
    title: message,
    icon: 'none'
  });
};
</script>

<style>
.profile-page {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 120rpx;
}

/* 头部样式 */
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: rgba(252, 242, 220, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.back-button {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-button image {
  width: 40rpx;
  height: 40rpx;
}

.header-title {
  font-size: 36rpx;
  font-weight: 600;
}

.settings-button {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.settings-button image {
  width: 40rpx;
  height: 40rpx;
}

/* 内容容器 */
.content-container {
  padding: 20rpx;
}

/* 宠物信息卡片 */
.pet-info-card {
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  border-radius: 28rpx;
  padding: 32rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 12rpx 32rpx rgba(255, 154, 118, 0.2);
  border: 1px solid rgba(255, 154, 118, 0.15);
}

.pet-header {
  display: flex;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.avatar-container {
  position: relative;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 6rpx solid #fff;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.3);
}

.avatar image {
  width: 100%;
  height: 100%;
}

.camera-button {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.4);
}

.camera-button image {
  width: 28rpx;
  height: 28rpx;
}

.pet-basic-info {
  flex: 1;
}

.pet-name-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 8rpx;
}

.pet-name {
  font-size: 36rpx;
  font-weight: bold;
}

.gender-badge {
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  background-color: #f3f4f6;
  color: #666;
}

.crown-icon {
  width: 32rpx;
  height: 32rpx;
}

.pet-breed {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 16rpx;
  display: block;
}

.personality-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.personality-tag {
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  background-color: rgba(255, 255, 255, 0.6);
  color: #333;
}

.pet-details {
  display: flex;
  justify-content: space-between;
  background-color: rgba(255, 255, 255, 0.6);
  border-radius: 12rpx;
  padding: 20rpx;
}

.details-column {
  flex: 1;
}

.detail-row {
  display: flex;
  margin-bottom: 12rpx;
}

.detail-label {
  font-size: 26rpx;
  color: #666;
  width: 100rpx;
}

.detail-value {
  font-size: 26rpx;
  color: #333;
  font-weight: 500;
}

/* 卡片通用样式 */
.card {
  background-color: #ffffff;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.12);
  border: 1px solid rgba(255, 154, 118, 0.08);
}

.card-header {
  margin-bottom: 20rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

/* 统计数据样式 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
  margin-bottom: 30rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #4a4a4a;
  margin-bottom: 4rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.primary-color {
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 成就列表样式 */
.achievements-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.achievement-item {
  display: flex;
  align-items: center;
  padding: 16rpx;
  background-color: #f9fafb;
  border-radius: 12rpx;
}

.achievement-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

.achievement-icon image {
  width: 32rpx;
  height: 32rpx;
}

.achievement-info {
  flex: 1;
}

.achievement-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 4rpx;
  display: block;
}

.achievement-desc {
  font-size: 24rpx;
  color: #666;
}

.star-icon {
  width: 40rpx;
  height: 40rpx;
}

/* 会员卡片样式 */
.membership-card {
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 12rpx 32rpx rgba(255, 154, 118, 0.35);
  color: #fff;
}

.membership-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.membership-title-container {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.membership-icon {
  width: 40rpx;
  height: 40rpx;
}

.membership-title {
  display: flex;
  flex-direction: column;
}

.title-text {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 4rpx;
}

.subtitle-text {
  font-size: 24rpx;
  opacity: 0.8;
}

.gift-icon {
  width: 48rpx;
  height: 48rpx;
}

.upgrade-button {
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 40rpx;
  padding: 16rpx 0;
  text-align: center;
  font-size: 28rpx;
  font-weight: 500;
}

/* 菜单列表样式 */
.menu-list {
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1px solid #f0f0f0;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 18rpx;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.15);
}

.menu-icon image {
  width: 32rpx;
  height: 32rpx;
}

.menu-info {
  flex: 1;
}

.menu-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 4rpx;
  display: block;
}

.menu-subtitle {
  font-size: 24rpx;
  color: #666;
}

.chevron-icon {
  width: 32rpx;
  height: 32rpx;
}
</style>