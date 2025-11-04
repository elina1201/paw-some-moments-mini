<template>
  <view class="activities-page">
    <view class="page-header">
      <text class="page-title">全部动态</text>
    </view>
    
    <view class="activities-list">
      <view 
        v-for="activity in activities" 
        :key="activity.id" 
        class="activity-item card"
        :class="{ 'no-border': activity.id === activities.length }"
      >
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
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      activities: [
        {
          id: 1,
          type: 'walk',
          icon: 'footprints',
          title: '散步时间',
          time: '今天 18:30',
          description: '和豆豆在公园散步了30分钟，它很开心！'
        },
        {
          id: 2,
          type: 'food',
          icon: 'bowl-food',
          title: '美味晚餐',
          time: '今天 18:00',
          description: '豆豆今天晚餐吃得很香，特别喜欢新买的狗粮。'
        },
        {
          id: 3,
          type: 'health',
          icon: 'stethoscope',
          title: '健康检查',
          time: '今天 15:00',
          description: '带豆豆去宠物医院做了常规检查，一切正常。'
        },
        {
          id: 4,
          type: 'play',
          icon: 'gift',
          title: '游戏时光',
          time: '今天 10:00',
          description: '和豆豆玩了它最喜欢的飞盘游戏，活力满满。'
        },
        {
          id: 5,
          type: 'walk',
          icon: 'footprints',
          title: '晨间散步',
          time: '今天 07:30',
          description: '清晨带豆豆到小区花园散步，空气清新。'
        }
      ]
    }
  },
  methods: {
    // 根据活动类型获取图标样式
    getIconClass(type) {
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
    },
    
    // 根据图标名称获取图标路径
    getIconSrc(icon) {
      return `/static/images/pet-avatar.jpg`;
    }
  }
}
</script>

<style>
.activities-page {
  padding: 20rpx;
}

.page-header {
  margin-bottom: 30rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  display: block;
}

.activities-list {
  padding: 0;
}

.activity-item {
  display: flex;
  padding: 24rpx;
  margin-bottom: 20rpx;
  border-bottom: 1px solid #f0f0f0;
}

.activity-item.no-border {
  border-bottom: none;
}

.activity-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 16rpx;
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
</style>