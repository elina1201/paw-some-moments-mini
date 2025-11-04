
<template>
  <view class="quick-actions">
    <text class="section-title">快捷操作</text>
    
    <!-- 主要操作卡片 -->
    <view class="main-action card" @tap="navigateTo('/pages/health/index', true)">
      <view class="main-action-content">
        <view class="main-action-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <view class="main-action-text">
          <text class="main-action-title">健康检查</text>
          <text class="main-action-desc">记录球球的健康状况</text>
        </view>
      </view>
      <!-- <view class="main-action-arrow">
        <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
      </view> -->
    </view>
    
    <!-- 次要操作卡片 -->
    <view class="minor-actions">
      <view class="minor-action card" @tap="navigateTo('/packageA/pages/feeding')">
        <view class="minor-action-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <text class="minor-action-text">喂食记录</text>
      </view>
      
      <view class="minor-action card" @tap="navigateTo('/packageA/pages/walking')">
        <view class="minor-action-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <text class="minor-action-text">散步记录</text>
      </view>
      
      <view class="minor-action card" @tap="navigateTo('/pages/album/index', true)">
        <view class="minor-action-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <text class="minor-action-text">拍照记录</text>
      </view>
      
      <view class="minor-action card" @tap="navigateTo('/packageA/pages/more')">
        <view class="minor-action-icon">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view>
        <text class="minor-action-text">更多</text>
      </view>
    </view>
  </view>
</template>

<script setup>
// 页面导航方法
const navigateTo = (url, isTabBar = false) => {
  if (isTabBar) {
    uni.switchTab({
      url: url
    });
  } else {
    uni.navigateTo({
      url: url,
      fail: (err) => {
        console.error('Navigation failed:', err);
        uni.showToast({
          title: '该功能即将上线',
          icon: 'none'
        });
      }
    });
  }
};
</script>

<style>
.quick-actions {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.main-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.main-action-content {
  display: flex;
  align-items: center;
}

.main-action-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

.main-action-icon image {
  width: 48rpx;
  height: 48rpx;
}

.main-action-text {
  display: flex;
  flex-direction: column;
}

.main-action-title {
  font-size: 32rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 4rpx;
}

.main-action-desc {
  font-size: 24rpx;
  color: #666;
}

.main-action-arrow image {
  width: 32rpx;
  height: 32rpx;
}

.minor-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.minor-action {
  width: 42%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.minor-action-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 18rpx;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 12rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

.minor-action-icon image {
  width: 36rpx;
  height: 36rpx;
}

.minor-action-text {
  font-size: 28rpx;
  color: #333;
}
</style>