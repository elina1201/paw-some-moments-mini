
<template>
  <view class="album-page">
    <!-- 头部 -->
    <view class="header">
      <view class="header-content">
        <view class="header-left">
          <view class="back-button" @tap="navigateBack">
            <image src="/static/icons/pet-hero.png" mode="aspectFit"></image>
          </view>
          <text class="header-title">球球的相册</text>
        </view>
        <view class="header-right">
          <view class="icon-button" @tap="takePhoto">
            <image src="/static/icons/camera.png" mode="aspectFit"></image>
          </view>
          <view class="icon-button" @tap="toggleViewMode">
            <image src="/static/icons/grid.png" mode="aspectFit"></image>
          </view>
        </view>
      </view>

      <!-- 标签过滤器 -->
      <view class="tags-filter">
        <scroll-view scroll-x="true" class="tags-scroll">
          <view class="tags-container">
            <view 
              v-for="tag in tags" 
              :key="tag" 
              class="tag-badge"
              :class="{ 'tag-active': activeFilter === tag }"
              @tap="setActiveFilter(tag)"
            >
              {{ tag }}
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- 相册内容 -->
    <view class="album-content">
      <!-- 选项卡 -->
      <view class="tabs">
        <view class="tabs-list">
          <view 
            class="tab-item" 
            :class="{ 'tab-active': activeTab === 'photos' }"
            @tap="activeTab = 'photos'"
          >
            照片
          </view>
          <view 
            class="tab-item" 
            :class="{ 'tab-active': activeTab === 'timeline' }"
            @tap="activeTab = 'timeline'"
          >
            时间轴
          </view>
          <view 
            class="tab-item" 
            :class="{ 'tab-active': activeTab === 'memories' }"
            @tap="activeTab = 'memories'"
          >
            回忆
          </view>
        </view>

        <!-- 照片选项卡内容 -->
        <view v-if="activeTab === 'photos'" class="tab-content">
          <view :class="viewMode === 'grid' ? 'photos-grid' : 'photos-list'">
            <view 
              v-for="photo in filteredPhotos" 
              :key="photo.id" 
              class="photo-card"
            >
              <view class="photo-image-container">
                <image 
                  :src="photo.url" 
                  :alt="photo.description" 
                  mode="aspectFill" 
                  class="photo-image"
                ></image>
                <view class="photo-overlay">
                  <view class="photo-actions">
                    <view class="photo-likes">
                      <image src="/static/icons/heart.png" mode="aspectFit"></image>
                      <text>{{ photo.likes }}</text>
                    </view>
                    <view class="photo-buttons">
                      <view class="photo-button">
                        <image src="/static/icons/share.png" mode="aspectFit"></image>
                      </view>
                      <view class="photo-button">
                        <image src="/static/icons/camera.png" mode="aspectFit"></image>
                      </view>
                    </view>
                  </view>
                </view>
              </view>
              <view v-if="viewMode === 'list'" class="photo-details">
                <text class="photo-description">{{ photo.description }}</text>
                <view class="photo-meta">
                  <view class="photo-tags">
                    <view v-for="tag in photo.tags" :key="tag" class="photo-tag">
                      {{ tag }}
                    </view>
                  </view>
                  <text class="photo-date">{{ photo.date }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 时间轴选项卡内容 -->
        <view v-if="activeTab === 'timeline'" class="tab-content">
          <view class="timeline-card">
            <view class="timeline-header">
              <image src="/static/icons/calendar.png" mode="aspectFit"></image>
              <text class="timeline-title">本月回顾</text>
            </view>
            <view class="timeline-photos">
              <image 
                v-for="photo in photos.slice(0, 4)" 
                :key="photo.id" 
                :src="photo.url" 
                mode="aspectFill" 
                class="timeline-photo"
              ></image>
            </view>
            <view class="timeline-summary">
              <text class="summary-title">1月球球成长记录</text>
              <text class="summary-text">共记录了 {{ photos.length }} 个美好瞬间</text>
            </view>
          </view>
        </view>

        <!-- 回忆选项卡内容 -->
        <view v-if="activeTab === 'memories'" class="tab-content">
          <view class="memories-card">
            <view class="memories-icon">
              <image src="/static/icons/heart.png" mode="aspectFit"></image>
            </view>
            <text class="memories-title">美好回忆制作中</text>
            <text class="memories-desc">我们正在为你制作专属的成长视频和纪念相册</text>
            <view class="memories-button" @tap="createMemories">
              开始制作回忆相册
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';

// 状态
const activeFilter = ref('全部');
const viewMode = ref('grid');
const activeTab = ref('photos');

// 导航方法
const navigateBack = () => {
  uni.navigateBack();
};

// 切换视图模式
const toggleViewMode = () => {
  viewMode.value = viewMode.value === 'grid' ? 'list' : 'grid';
};

// 设置过滤器
const setActiveFilter = (tag) => {
  activeFilter.value = tag;
};

// 拍照功能
const takePhoto = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['camera', 'album'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0];
      
      // 添加到相册
      const newPhoto = {
        id: Date.now(),
        url: tempFilePath,
        date: new Date().toISOString().split('T')[0],
        tags: ['新照片'],
        likes: 0,
        description: '刚刚拍摄的照片'
      };
      
      photos.value.unshift(newPhoto);
      
      uni.showToast({
        title: '照片已添加',
        icon: 'success'
      });
    },
    fail: (err) => {
      console.error('选择图片失败:', err);
      uni.showToast({
        title: '选择图片失败',
        icon: 'none'
      });
    }
  });
};

// 创建回忆相册
const createMemories = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  });
};

// 模拟相册数据
const photos = ref([
  {
    id: 1,
    url: "/static/images/pet-avatar.jpg",
    date: "2024-01-15",
    tags: ["睡觉", "可爱"],
    likes: 12,
    description: "球球今天睡得好香"
  },
  {
    id: 2,
    url: "/static/image/pet-hero.jpg",
    date: "2024-01-14",
    tags: ["玩耍", "活泼"],
    likes: 8,
    description: "和新玩具玩得很开心"
  },
  {
    id: 3,
    url: "/static/images/header-pattern.png",
    date: "2024-01-13",
    tags: ["洗澡", "干净"],
    likes: 15,
    description: "洗澡后毛茸茸的"
  },
  {
    id: 4,
    url: "/static/images/pet-avatar.jpg",
    date: "2024-01-12",
    tags: ["吃饭", "美食"],
    likes: 6,
    description: "今天的小鱼干真香"
  },
  {
    id: 5,
    url: "/static/image/pet-hero.jpg",
    date: "2024-01-11",
    tags: ["散步", "户外"],
    likes: 20,
    description: "公园里的阳光很温暖"
  },
  {
    id: 6,
    url: "/static/images/header-pattern.png",
    date: "2024-01-10",
    tags: ["睡觉", "萌"],
    likes: 25,
    description: "窝在毯子里的小天使"
  }
]);

// 标签列表
const tags = ref(["全部", "睡觉", "玩耍", "洗澡", "吃饭", "散步"]);

// 过滤后的照片
const filteredPhotos = computed(() => {
  if (activeFilter.value === '全部') {
    return photos.value;
  } else {
    return photos.value.filter(photo => photo.tags.includes(activeFilter.value));
  }
});
</script>

<style>
.album-page {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 120rpx;
}

/* 头部样式 */
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: rgba(255, 255, 255, 0.95);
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

.header-right {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.icon-button {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-button image {
  width: 40rpx;
  height: 40rpx;
}

/* 标签过滤器样式 */
.tags-filter {
  padding: 0 20rpx 20rpx;
}

.tags-scroll {
  width: 100%;
  white-space: nowrap;
}

.tags-container {
  display: flex;
  padding: 4rpx 0;
}

.tag-badge {
  padding: 8rpx 24rpx;
  border-radius: 32rpx;
  font-size: 24rpx;
  background-color: #f3f4f6;
  color: #666;
  margin-right: 16rpx;
  display: inline-block;
}

.tag-active {
  background-color: #3C7EFF;
  color: #fff;
}

/* 相册内容样式 */
.album-content {
  padding: 20rpx;
}

/* 选项卡样式 */
.tabs-list {
  display: flex;
  background-color: #f3f4f6;
  border-radius: 8rpx;
  margin-bottom: 30rpx;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 28rpx;
  color: #666;
}

.tab-active {
  background-color: #fff;
  color: #333;
  font-weight: 500;
  border-radius: 8rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

/* 照片网格样式 */
.photos-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

/* 照片列表样式 */
.photos-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

/* 照片卡片样式 */
.photo-card {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.photo-image-container {
  position: relative;
  overflow: hidden;
}

.photo-image {
  width: 100%;
  height: 360rpx;
  transition: transform 0.3s;
}

.photo-card:active .photo-image {
  transform: scale(1.05);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.photo-card:active .photo-overlay {
  opacity: 1;
}

.photo-actions {
  position: absolute;
  bottom: 16rpx;
  left: 16rpx;
  right: 16rpx;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.photo-likes {
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: #fff;
  font-size: 24rpx;
}

.photo-likes image {
  width: 24rpx;
  height: 24rpx;
}

.photo-buttons {
  display: flex;
  gap: 8rpx;
}

.photo-button {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.photo-button image {
  width: 28rpx;
  height: 28rpx;
}

.photo-details {
  padding: 20rpx;
}

.photo-description {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
}

.photo-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.photo-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
}

.photo-tag {
  font-size: 22rpx;
  color: #666;
  background-color: #f3f4f6;
  padding: 4rpx 12rpx;
  border-radius: 16rpx;
}

.photo-date {
  font-size: 22rpx;
  color: #999;
}

/* 时间轴样式 */
.timeline-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.timeline-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 20rpx;
}

.timeline-header image {
  width: 40rpx;
  height: 40rpx;
}

.timeline-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.timeline-photos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12rpx;
  margin-bottom: 20rpx;
}

.timeline-photo {
  width: 100%;
  height: 240rpx;
  border-radius: 8rpx;
}

.timeline-summary {
  padding: 16rpx;
  background-color: #f9fafb;
  border-radius: 8rpx;
}

.summary-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 8rpx;
  display: block;
}

.summary-text {
  font-size: 24rpx;
  color: #666;
}

/* 回忆样式 */
.memories-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.memories-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #e6f0ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24rpx;
}

.memories-icon image {
  width: 60rpx;
  height: 60rpx;
}

.memories-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 16rpx;
}

.memories-desc {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 32rpx;
}

.memories-button {
  background-color: #3C7EFF;
  color: #fff;
  padding: 20rpx 40rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
}
</style>