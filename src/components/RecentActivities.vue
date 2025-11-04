<template>
  <view class="recent-activities">
    <text class="section-title">最近动态</text>

    <view class="activities-list card">
      <view v-for="activity in activities" :key="activity.id" class="activity-item"
        :class="{ 'no-border': activity.id === activities.length }">
        <view class="activity-icon" :class="getIconClass(activity.type)">
          <image :src="getIconSrc(activity.icon)" mode="aspectFit"></image>
        </view>

        <view class="activity-content">
          <view class="activity-header">
            <text class="activity-title">{{ activity.title }}</text>
            <text class="activity-time">{{ activity.time }}</text>
          </view>
          <text class="activity-description">{{ activity.description }}</text>
        </view>
      </view>

      <view class="view-all-btn" @tap="viewAllActivities">
        <text>查看全部</text>
        <image src="/static/icons/chevron-right.png" mode="aspectFit"></image>
      </view>
    </view>
  </view>
</template>

<script setup>
// 定义props
const props = defineProps({
  activities: {
    type: Array,
    required: true
  }
});

// 根据活动类型获取图标样式
const getIconClass = (type) => {
  switch (type) {
    case 'walk':
      return 'icon-walk';
    case 'food':
      return 'icon-food';
    case 'health':
      return 'icon-health';
    case 'play':
      return 'icon-play';
    default:
      return 'icon-default';
  }
};

// 根据图标名称获取图标路径
const getIconSrc = (icon) => {
  return `/static/images/placeholder.svg`;
};

// 查看全部活动
const viewAllActivities = () => {
  uni.navigateTo({
    url: '/packageA/pages/activities'
  });
};
</script>

<style>
.recent-activities {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.activities-list {
  padding: 0;
  overflow: hidden;
}

.activity-item {
  display: flex;
  padding: 24rpx;
  border-bottom: 1px solid #f0f0f0;
}

.activity-item.no-border {
  border-bottom: none;
}

.activity-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 18rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.activity-icon image {
  width: 36rpx;
  height: 36rpx;
}

.icon-walk {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdbb 100%);
  box-shadow: 0 4rpx 12rpx rgba(168, 230, 207, 0.3);
}

.icon-food {
  background: linear-gradient(135deg, #ffd89b 0%, #ffb347 100%);
  box-shadow: 0 4rpx 12rpx rgba(255, 216, 155, 0.3);
}

.icon-health {
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
}

.icon-play {
  background: linear-gradient(135deg, #dda0dd 0%, #c8a2c8 100%);
  box-shadow: 0 4rpx 12rpx rgba(221, 160, 221, 0.3);
}

.icon-default {
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.15);
}

.activity-content {
  flex: 1;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.activity-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.activity-time {
  font-size: 24rpx;
  color: #999;
}

.activity-description {
  font-size: 26rpx;
  color: #666;
  line-height: 1.4;
}

.view-all-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
  border-top: 1px solid #f0f0f0;
}

.view-all-btn text {
  font-size: 28rpx;
  color: #3C7EFF;
  margin-right: 8rpx;
}

.view-all-btn image {
  width: 24rpx;
  height: 24rpx;
}
</style>