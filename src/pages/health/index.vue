<template>
  <view class="health-page">
    <!-- 头部 -->
    <view class="header">
      <!-- 状态栏占位 -->
      <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
      
      <view class="header-content">
        <view class="header-left">
          <!-- <view class="back-button" @tap="navigateBack">
            <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
          </view> -->
          <text class="header-title">健康档案</text>
        </view>
        <!-- <view class="add-button" @tap="showAddOptions">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view> -->
      </view>
    </view>

    <!-- 主要内容 -->
    <view class="content-container">
      <!-- 健康概览卡片 -->
      <view class="health-overview-card">
        <view class="overview-header">
          <view class="overview-title">
            <view class="icon-circle">
              <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
            </view>
            <view class="title-text">
              <text class="title">球球健康状态</text>
              <text class="subtitle">整体状况良好</text>
            </view>
          </view>
          <view class="status-badge">健康</view>
        </view>
        <view class="overview-stats">
          <view class="stat-item">
            <text class="stat-value">4.2</text>
            <text class="stat-label">体重(kg)</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">2</text>
            <text class="stat-label">待提醒</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">15</text>
            <text class="stat-label">天前检查</text>
          </view>
        </view>
      </view>

      <!-- 标签页 -->
      <view class="tabs">
        <view class="tabs-header">
          <view v-for="tab in tabs" :key="tab.value" class="tab-item" :class="{ 'active': activeTab === tab.value }"
            @tap="activeTab = tab.value">
            {{ tab.label }}
          </view>
        </view>

        <!-- 疫苗标签内容 -->
        <view v-if="activeTab === 'vaccines'" class="tab-content">
          <view v-for="record in vaccineRecords" :key="record.id" class="record-card">
            <view class="record-header">
              <view class="record-title">
                <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
                <text>{{ record.name }}</text>
              </view>
              <view class="record-badge" :class="getStatusClass(record.status)">
                {{ getStatusText(record.status) }}
              </view>
            </view>
            <view class="record-details">
              <view class="detail-row">
                <text class="detail-label">接种日期:</text>
                <text class="detail-value">{{ record.date }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">下次接种:</text>
                <text class="detail-value" :class="{ 'text-overdue': record.status === 'overdue' }">
                  {{ record.nextDue }}
                </text>
              </view>
            </view>
          </view>
        </view>

        <!-- 体重标签内容 -->
        <view v-if="activeTab === 'weight'" class="tab-content">
          <view class="record-card">
            <view class="card-header">
              <view class="card-title">
                <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
                <text>体重变化趋势</text>
              </view>
            </view>
            <view class="card-content">
              <view class="chart-placeholder">
                <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
                <text>体重图表</text>
              </view>
              <view class="weight-records">
                <view v-for="(record, index) in weightRecords" :key="index" class="weight-record-item">
                  <text class="record-date">{{ record.date }}</text>
                  <text class="record-weight">{{ record.weight }} kg</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 病历标签内容 -->
        <view v-if="activeTab === 'medical'" class="tab-content">
          <view v-for="record in medicalRecords" :key="record.id" class="record-card">
            <view class="record-header">
              <view class="record-title">
                <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
                <view class="title-with-date">
                  <text class="title-text">{{ record.type }}</text>
                  <text class="date-text">{{ record.date }}</text>
                </view>
              </view>
              <view class="record-badge" :class="record.status === 'normal' ? 'badge-normal' : 'badge-treated'">
                {{ record.status === 'normal' ? '正常' : '已治疗' }}
              </view>
            </view>
            <view class="record-details">
              <view class="detail-row">
                <text class="detail-label">医生:</text>
                <text class="detail-value">{{ record.doctor }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">医院:</text>
                <text class="detail-value">{{ record.clinic }}</text>
              </view>
              <view class="notes-box">
                <text>{{ record.notes }}</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 提醒标签内容 -->
        <view v-if="activeTab === 'reminders'" class="tab-content">
          <view class="reminder-card overdue-reminder">
            <view class="reminder-header">
              <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
              <text class="reminder-title overdue">驱虫已过期</text>
            </view>
            <text class="reminder-desc">上次驱虫时间: 2023-11-20，建议尽快安排</text>
            <view class="reminder-button overdue-button" @tap="makeAppointment">
              立即预约
            </view>
          </view>

          <view class="reminder-card upcoming-reminder">
            <view class="reminder-header">
              <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
              <text class="reminder-title">三联疫苗即将到期</text>
            </view>
            <text class="reminder-desc">下次接种时间: 2024-12-15，还有 11 个月</text>
            <view class="reminder-button secondary-button" @tap="setReminder">
              设置提醒
            </view>
          </view>

          <view class="reminder-card normal-reminder">
            <view class="reminder-header">
              <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
              <text class="reminder-title">定期体检</text>
            </view>
            <text class="reminder-desc">建议每6个月进行一次常规体检</text>
            <view class="reminder-button primary-button" @tap="scheduleCheckup">
              预约体检
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { getStatusBarHeight } from '@/utils/system';

// 获取状态栏高度
const statusBarHeight = ref(getStatusBarHeight());

// 标签页配置
const tabs = [
  { label: '疫苗', value: 'vaccines' },
  { label: '体重', value: 'weight' },
  { label: '病历', value: 'medical' },
  { label: '提醒', value: 'reminders' }
];

// 当前激活的标签
const activeTab = ref('vaccines');

// 模拟疫苗记录数据
const vaccineRecords = ref([
  {
    id: 1,
    name: "狂犬疫苗",
    date: "2024-01-10",
    nextDue: "2025-01-10",
    status: "completed"
  },
  {
    id: 2,
    name: "三联疫苗",
    date: "2023-12-15",
    nextDue: "2024-12-15",
    status: "due_soon"
  },
  {
    id: 3,
    name: "驱虫",
    date: "2023-11-20",
    nextDue: "2024-02-20",
    status: "overdue"
  }
]);

// 模拟体重记录数据
const weightRecords = ref([
  { date: "2024-01-15", weight: 4.2 },
  { date: "2024-01-01", weight: 4.0 },
  { date: "2023-12-15", weight: 3.8 },
  { date: "2023-12-01", weight: 3.6 },
  { date: "2023-11-15", weight: 3.4 }
]);

// 模拟医疗记录数据
const medicalRecords = ref([
  {
    id: 1,
    date: "2024-01-08",
    type: "常规检查",
    doctor: "张医生",
    clinic: "宠爱动物医院",
    notes: "身体状况良好，建议定期驱虫",
    status: "normal"
  },
  {
    id: 2,
    date: "2023-12-20",
    type: "感冒治疗",
    doctor: "李医生",
    clinic: "宠爱动物医院",
    notes: "轻微上呼吸道感染，已开药",
    status: "treated"
  }
]);

// 根据状态获取样式类
const getStatusClass = (status) => {
  switch (status) {
    case "completed": return "badge-completed";
    case "due_soon": return "badge-due-soon";
    case "overdue": return "badge-overdue";
    default: return "badge-default";
  }
};

// 根据状态获取文本
const getStatusText = (status) => {
  switch (status) {
    case "completed": return "已完成";
    case "due_soon": return "即将到期";
    case "overdue": return "已过期";
    default: return "待处理";
  }
};

// 导航方法
const navigateBack = () => {
  uni.navigateBack();
};

// 显示添加选项
const showAddOptions = () => {
  uni.showActionSheet({
    itemList: ['添加疫苗记录', '添加体重记录', '添加病历记录', '添加提醒'],
    success: (res) => {
      console.log('用户点击了第' + (res.tapIndex + 1) + '个按钮');
    }
  });
};

// 预约方法
const makeAppointment = () => {
  uni.showToast({
    title: '预约功能开发中',
    icon: 'none'
  });
};

// 设置提醒方法
const setReminder = () => {
  uni.showToast({
    title: '提醒已设置',
    icon: 'success'
  });
};

// 预约体检方法
const scheduleCheckup = () => {
  uni.showToast({
    title: '体检预约功能开发中',
    icon: 'none'
  });
};
</script>

<style>
.health-page {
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

.add-button {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-button image {
  width: 40rpx;
  height: 40rpx;
}

/* 内容容器 */
.content-container {
  padding: 20rpx;
}

/* 健康概览卡片 */
.health-overview-card {
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.15);
  border: 1px solid rgba(255, 154, 118, 0.1);
}

.overview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.overview-title {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.icon-circle {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
}

.icon-circle image {
  width: 40rpx;
  height: 40rpx;
}

.title-text {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.subtitle {
  font-size: 24rpx;
  color: #666;
}

.status-badge {
  padding: 8rpx 24rpx;
  border-radius: 32rpx;
  font-size: 24rpx;
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdbb 100%);
  color: #2d6a4f;
  font-weight: 600;
  box-shadow: 0 4rpx 8rpx rgba(168, 230, 207, 0.3);
}

.overview-stats {
  display: flex;
  justify-content: space-between;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 4rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
}

/* 标签页样式 */
.tabs {
  background-color: #ffffff;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.12);
  border: 1px solid rgba(255, 154, 118, 0.08);
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid #f0f0f0;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666;
  position: relative;
}

.tab-item.active {
  color: #ff9a76;
  font-weight: 600;
}

.tab-item.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50rpx;
  height: 5rpx;
  background: linear-gradient(90deg, #ff9a76 0%, #ff7979 100%);
  border-radius: 3rpx;
  box-shadow: 0 2rpx 8rpx rgba(255, 154, 118, 0.4);
}

.tab-content {
  padding: 20rpx;
}

/* 记录卡片样式 */
.record-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 154, 118, 0.08);
  border: 1px solid rgba(255, 154, 118, 0.1);
  transition: all 0.3s;
}

.record-card:active {
  transform: translateY(-2rpx);
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.15);
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.record-title {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.record-title image {
  width: 32rpx;
  height: 32rpx;
}

.title-with-date {
  display: flex;
  flex-direction: column;
}

.title-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.date-text {
  font-size: 22rpx;
  color: #999;
}

.record-badge {
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.badge-completed {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdbb 100%);
  color: #2d6a4f;
  font-weight: 600;
}

.badge-due-soon {
  background: linear-gradient(135deg, #ffd89b 0%, #ffb347 100%);
  color: #8b5a00;
  font-weight: 600;
}

.badge-overdue {
  background: linear-gradient(135deg, #ffb3ba 0%, #ff8a95 100%);
  color: #8b0000;
  font-weight: 600;
}

.badge-normal {
  background-color: #e6f7ee;
  color: #10b981;
}

.badge-treated {
  background-color: #e6f0ff;
  color: #3C7EFF;
}

.record-details {
  padding-top: 16rpx;
}

.detail-row {
  display: flex;
  margin-bottom: 8rpx;
}

.detail-label {
  font-size: 26rpx;
  color: #666;
  width: 160rpx;
}

.detail-value {
  font-size: 26rpx;
  color: #333;
  flex: 1;
}

.text-overdue {
  color: #ef4444;
}

.notes-box {
  background-color: #f9fafb;
  padding: 16rpx;
  border-radius: 8rpx;
  margin-top: 16rpx;
  font-size: 26rpx;
  color: #666;
}

/* 图表占位符 */
.chart-placeholder {
  height: 300rpx;
  background-color: #f9fafb;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
}

.chart-placeholder image {
  width: 80rpx;
  height: 80rpx;
  margin-bottom: 16rpx;
}

.chart-placeholder text {
  font-size: 28rpx;
  color: #999;
}

/* 体重记录样式 */
.weight-records {
  display: flex;
  flex-direction: column;
}

.weight-record-item {
  display: flex;
  justify-content: space-between;
  padding: 16rpx 0;
  border-bottom: 1px solid #f0f0f0;
}

.weight-record-item:last-child {
  border-bottom: none;
}

.record-date {
  font-size: 26rpx;
  color: #666;
}

.record-weight {
  font-size: 26rpx;
  font-weight: 500;
  color: #333;
}

/* 提醒卡片样式 */
.reminder-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 154, 118, 0.08);
  border: 1px solid rgba(255, 154, 118, 0.1);
}

.overdue-reminder {
  border-left: 5rpx solid #ff7979;
  background: linear-gradient(90deg, rgba(255, 121, 121, 0.05) 0%, #ffffff 100%);
}

.upcoming-reminder {
  border-left: 5rpx solid #ffb347;
  background: linear-gradient(90deg, rgba(255, 179, 71, 0.05) 0%, #ffffff 100%);
}

.normal-reminder {
  border-left: 5rpx solid #7fcdbb;
  background: linear-gradient(90deg, rgba(127, 205, 187, 0.05) 0%, #ffffff 100%);
}

.reminder-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 12rpx;
}

.reminder-header image {
  width: 32rpx;
  height: 32rpx;
}

.reminder-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.reminder-title.overdue {
  color: #ef4444;
}

.reminder-desc {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 20rpx;
  display: block;
}

.reminder-button {
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
  font-size: 26rpx;
  text-align: center;
  display: inline-block;
}

.overdue-button {
  background: linear-gradient(135deg, #ff7979 0%, #ff6b6b 100%);
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(255, 121, 121, 0.3);
}

.primary-button {
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
}

.secondary-button {
  background-color: #f3f4f6;
  color: #333;
}
</style>