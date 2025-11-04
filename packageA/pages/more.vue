<template>
    <view class="more-page">
        <view class="page-header">
            <text class="page-title">更多功能</text>
        </view>

        <view class="content">
            <!-- 功能分类 -->
            <view class="category-section">
                <text class="category-title">日常护理</text>
                <view class="function-list">
                    <view v-for="item in dailyCare" :key="item.id" class="function-item card"
                        @tap="handleFunction(item)">
                        <view class="function-icon" :style="{ backgroundColor: item.color }">
                            <image :src="item.icon" mode="aspectFit"></image>
                        </view>
                        <view class="function-info">
                            <text class="function-name">{{ item.name }}</text>
                            <text class="function-desc">{{ item.desc }}</text>
                        </view>
                        <view class="function-arrow">
                            <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
                        </view>
                    </view>
                </view>
            </view>

            <view class="category-section">
                <text class="category-title">健康管理</text>
                <view class="function-list">
                    <view v-for="item in healthManage" :key="item.id" class="function-item card"
                        @tap="handleFunction(item)">
                        <view class="function-icon" :style="{ backgroundColor: item.color }">
                            <image :src="item.icon" mode="aspectFit"></image>
                        </view>
                        <view class="function-info">
                            <text class="function-name">{{ item.name }}</text>
                            <text class="function-desc">{{ item.desc }}</text>
                        </view>
                        <view class="function-arrow">
                            <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
                        </view>
                    </view>
                </view>
            </view>

            <view class="category-section">
                <text class="category-title">其他</text>
                <view class="function-list">
                    <view v-for="item in others" :key="item.id" class="function-item card" @tap="handleFunction(item)">
                        <view class="function-icon" :style="{ backgroundColor: item.color }">
                            <image :src="item.icon" mode="aspectFit"></image>
                        </view>
                        <view class="function-info">
                            <text class="function-name">{{ item.name }}</text>
                            <text class="function-desc">{{ item.desc }}</text>
                        </view>
                        <view class="function-arrow">
                            <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup>
import { ref } from 'vue';

const dailyCare = ref([
    {
        id: 1,
        name: '洗澡记录',
        desc: '记录宠物洗澡时间',
        icon: '/static/images/pet-avatar.jpg',
        color: '#e6f7ff',
        path: '/pages/index/bath'
    },
    {
        id: 2,
        name: '美容记录',
        desc: '记录美容护理',
        icon: '/static/images/pet-avatar.jpg',
        color: '#fff0f6',
        path: '/pages/index/grooming'
    },
    {
        id: 3,
        name: '训练记录',
        desc: '记录训练进度',
        icon: '/static/images/pet-avatar.jpg',
        color: '#f0f5ff',
        path: '/pages/index/training'
    }
]);

const healthManage = ref([
    {
        id: 4,
        name: '疫苗记录',
        desc: '管理疫苗接种',
        icon: '/static/images/pet-avatar.jpg',
        color: '#e6fffb',
        path: '/pages/index/vaccine'
    },
    {
        id: 5,
        name: '驱虫记录',
        desc: '记录驱虫时间',
        icon: '/static/images/pet-avatar.jpg',
        color: '#fff7e6',
        path: '/pages/index/deworming'
    },
    {
        id: 6,
        name: '体重记录',
        desc: '追踪体重变化',
        icon: '/static/images/pet-avatar.jpg',
        color: '#f9f0ff',
        path: '/pages/index/weight'
    }
]);

const others = ref([
    {
        id: 7,
        name: '提醒设置',
        desc: '设置各类提醒',
        icon: '/static/images/pet-avatar.jpg',
        color: '#feffe6',
        path: '/pages/index/reminder'
    },
    {
        id: 8,
        name: '数据统计',
        desc: '查看统计报表',
        icon: '/static/images/pet-avatar.jpg',
        color: '#e6f4ff',
        path: '/pages/index/statistics'
    }
]);

const handleFunction = (item) => {
    uni.showToast({
        title: '功能开发中',
        icon: 'none'
    });
};
</script>

<style scoped>
.more-page {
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

.category-section {
    margin-bottom: 32rpx;
}

.category-title {
    font-size: 28rpx;
    color: #999;
    margin-bottom: 16rpx;
    display: block;
    padding-left: 8rpx;
}

.function-list {
    display: flex;
    flex-direction: column;
    gap: 12rpx;
}

.card {
    background: #fcf2dc;
    border-radius: 16rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.function-item {
    display: flex;
    align-items: center;
    padding: 24rpx;
}

.function-icon {
    width: 64rpx;
    height: 64rpx;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16rpx;
}

.function-icon image {
    width: 36rpx;
    height: 36rpx;
}

.function-info {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.function-name {
    font-size: 30rpx;
    color: #333;
    font-weight: 500;
    margin-bottom: 4rpx;
}

.function-desc {
    font-size: 24rpx;
    color: #999;
}

.function-arrow image {
    width: 24rpx;
    height: 24rpx;
}
</style>
