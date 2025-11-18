
<template>
  <view class="health-page">
    <!-- 头部 -->
    <view class="header">
      <view class="header-content">
        <view class="header-left">
          <!-- <view class="back-button" @tap="navigateBack">
            <image src="/static/icons/arrow-left.png" mode="aspectFit"></image>
          </view> -->
          <text class="header-title">健康档案</text>
        </view>
        <!-- <view class="add-button" @tap="showAddOptions">
          <image src="/static/icons/plus.png" mode="aspectFit"></image>
        </view> -->
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="healthStore.loading" class="loading-state">
      <view class="loading-spinner"></view>
      <text class="loading-text">加载健康数据中...</text>
    </view>

    <!-- 主要内容 -->
    <view v-else class="content-container">
      <!-- 健康概览卡片 -->
      <view class="health-overview-card">
        <view class="overview-header">
          <view class="overview-title">
            <view class="icon-circle">
              <image src="/static/icons/heart.png" mode="aspectFit"></image>
            </view>
            <view class="title-text">
              <text class="title">{{ currentPet?.name || '宠物' }}健康状态</text>
              <text class="subtitle">{{ getHealthStatusText() }}</text>
            </view>
          </view>
          <view class="status-badge" :class="getHealthStatusClass()">{{ getHealthStatusText() }}</view>
        </view>
        <view class="overview-stats">
          <view class="stat-item">
            <text class="stat-value">{{ healthStats.weight.toFixed(1) }}</text>
            <text class="stat-label">体重(kg)</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ healthStats.reminders }}</text>
            <text class="stat-label">待提醒</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ healthStats.daysSinceLastCheckup }}</text>
            <text class="stat-label">天前检查</text>
          </view>
        </view>
      </view>

      <!-- 标签页 -->
      <view class="tabs">
        <view class="tabs-header">
          <view 
            v-for="tab in tabs" 
            :key="tab.value" 
            class="tab-item" 
            :class="{ 'active': activeTab === tab.value }"
            @tap="activeTab = tab.value"
          >
            {{ tab.label }}
          </view>
        </view>

        <!-- 疫苗标签内容 -->
        <view v-if="activeTab === 'vaccines'" class="tab-content">
          <view 
            v-for="record in vaccineRecords" 
            :key="record.id" 
            class="record-card"
          >
            <view class="record-header">
              <view class="record-title">
                <image src="/static/icons/syringe.png" mode="aspectFit"></image>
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
                <image src="/static/icons/weight.png" mode="aspectFit"></image>
                <text>体重变化趋势</text>
              </view>
            </view>
            <view class="card-content">
              <view class="chart-placeholder">
                <image src="/static/icons/activity.png" mode="aspectFit"></image>
                <text>体重图表</text>
              </view>
              <view class="weight-records">
                <view 
                  v-for="(record, index) in weightRecords" 
                  :key="index" 
                  class="weight-record-item"
                >
                  <text class="record-date">{{ record.date }}</text>
                  <text class="record-weight">{{ record.weight }} kg</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 病历标签内容 -->
        <view v-if="activeTab === 'medical'" class="tab-content">
          <view 
            v-for="record in medicalRecords" 
            :key="record.id" 
            class="record-card"
          >
            <view class="record-header">
              <view class="record-title">
                <image src="/static/icons/thermometer.png" mode="aspectFit"></image>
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
              <image src="/static/icons/alert-circle.png" mode="aspectFit"></image>
              <text class="reminder-title overdue">驱虫已过期</text>
            </view>
            <text class="reminder-desc">上次驱虫时间: 2023-11-20，建议尽快安排</text>
            <view class="reminder-button overdue-button" @tap="makeAppointment">
              立即预约
            </view>
          </view>

          <view class="reminder-card upcoming-reminder">
            <view class="reminder-header">
              <image src="/static/icons/calendar.png" mode="aspectFit"></image>
              <text class="reminder-title">三联疫苗即将到期</text>
            </view>
            <text class="reminder-desc">下次接种时间: 2024-12-15，还有 11 个月</text>
            <view class="reminder-button secondary-button" @tap="setReminder">
              设置提醒
            </view>
          </view>

          <view class="reminder-card normal-reminder">
            <view class="reminder-header">
              <image src="/static/icons/pill.png" mode="aspectFit"></image>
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
import { ref, computed, onMounted } from 'vue';
import { usePetStore } from '@/stores/pet-api';
import { useHealthStore } from '@/stores/health-api';

// 使用 Store
const petStore = usePetStore();
const healthStore = useHealthStore();

// 标签页配置
const tabs = [
  { label: '疫苗', value: 'vaccines' },
  { label: '体重', value: 'weight' },
  { label: '病历', value: 'medical' },
  { label: '提醒', value: 'reminders' }
];

// 当前激活的标签
const activeTab = ref('vaccines');

// 计算属性 - 真实数据
const currentPet = computed(() => petStore.currentPet);

const vaccineRecords = computed(() => {
  if (!currentPet.value) return [];
  return healthStore.getVaccinesByPetId(currentPet.value.id);
});

const weightRecords = computed(() => {
  if (!currentPet.value) return [];
  return healthStore.getWeightsByPetId(currentPet.value.id);
});

const medicalRecords = computed(() => {
  if (!currentPet.value) return [];
  return healthStore.getMedicalsByPetId(currentPet.value.id);
});

const overdueVaccines = computed(() => healthStore.overdueVaccines);
const dueSoonVaccines = computed(() => healthStore.dueSoonVaccines);

const weightTrend = computed(() => {
  if (!currentPet.value) return null;
  return healthStore.weightTrend(currentPet.value.id);
});

const healthStats = computed(() => {
  const trend = weightTrend.value;
  const overdueCount = overdueVaccines.value.length;
  const dueSoonCount = dueSoonVaccines.value.length;
  
  return {
    weight: trend?.current || 0,
    reminders: overdueCount + dueSoonCount,
    daysSinceLastCheckup: 15 // 这里可以计算实际的最近检查天数
  };
});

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

// 获取健康状态文本
const getHealthStatusText = () => {
  const overdueCount = overdueVaccines.value.length;
  if (overdueCount > 0) return '需要关注';
  if (dueSoonVaccines.value.length > 0) return '即将到期';
  return '健康状况良好';
};

// 获取健康状态样式类
const getHealthStatusClass = () => {
  const overdueCount = overdueVaccines.value.length;
  if (overdueCount > 0) return 'status-warning';
  if (dueSoonVaccines.value.length > 0) return 'status-attention';
  return 'status-healthy';
};

// 加载健康数据
const loadHealthData = async () => {
  if (!currentPet.value) {
    await petStore.loadPets();
  }
  
  if (currentPet.value) {
    await healthStore.loadHealthData(currentPet.value.id);
  }
};

// 页面加载时获取数据
onMounted(() => {
  loadHealthData();
});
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
  background: linear-gradient(135deg, #f0f7ff 0%, #e6f0ff 100%);
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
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
  background-color: rgba(60, 126, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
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
  background-color: #e6f7ee;
  color: #10b981;
  font-weight: 500;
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
  font-weight: 600;
  color: #3C7EFF;
  margin-bottom: 4rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
}

/* 标签页样式 */
.tabs {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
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
  color: #3C7EFF;
  font-weight: 500;
}

.tab-item.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 4rpx;
  background-color: #3C7EFF;
  border-radius: 2rpx;
}

.tab-content {
  padding: 20rpx;
}

/* 记录卡片样式 */
.record-card {
  background-color: #fff;
  border-radius: 12rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.03);
  border: 1px solid #f0f0f0;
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
  background-color: #e6f7ee;
  color: #10b981;
}

.badge-due-soon {
  background-color: #fef3c7;
  color: #f59e0b;
}

.badge-overdue {
  background-color: #fee2e2;
  color: #ef4444;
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
  background-color: #fff;
  border-radius: 12rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.03);
}

.overdue-reminder {
  border-left: 4rpx solid #ef4444;
}

.upcoming-reminder {
  border-left: 4rpx solid #f59e0b;
}

.normal-reminder {
  border-left: 4rpx solid #3C7EFF;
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
  background-color: #ef4444;
  color: #fff;
}

.primary-button {
  background-color: #3C7EFF;
  color: #fff;
}

.secondary-button {
  background-color: #f3f4f6;
  color: #333;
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
  border: 6rpx solid rgba(60, 126, 255, 0.2);
  border-top-color: #3C7EFF;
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

/* 健康状态样式 */
.status-healthy {
  background-color: #e6f7ee;
  color: #10b981;
}

.status-attention {
  background-color: #fef3c7;
  color: #f59e0b;
}

.status-warning {
  background-color: #fee2e2;
  color: #ef4444;
}
</style>