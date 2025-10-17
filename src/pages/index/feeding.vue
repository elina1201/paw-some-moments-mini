<template>
  <view class="feeding-page">
    <view class="page-header">
      <text class="page-title">喂食记录</text>
    </view>
    
    <view class="content">
      <!-- 添加记录按钮 -->
      <view class="add-button card" @tap="showAddDialog = true">
        <view class="add-icon">+</view>
        <text class="add-text">添加喂食记录</text>
      </view>
      
      <!-- 今日统计 -->
      <view class="stats-card card">
        <text class="stats-title">今日统计</text>
        <view class="stats-content">
          <view class="stat-item">
            <text class="stat-value">{{ todayFeedings }}</text>
            <text class="stat-label">次数</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">{{ todayAmount }}g</text>
            <text class="stat-label">总量</text>
          </view>
        </view>
      </view>
      
      <!-- 喂食记录列表 -->
      <view class="records-section">
        <text class="section-title">历史记录</text>
        <view class="records-list">
          <view 
            v-for="record in feedingRecords" 
            :key="record.id" 
            class="record-item card"
          >
            <view class="record-icon">
              <image src="/static/icons/bowl-food.png" mode="aspectFit"></image>
            </view>
            <view class="record-content">
              <text class="record-title">{{ record.foodType }}</text>
              <text class="record-detail">{{ record.amount }}g · {{ record.time }}</text>
              <text v-if="record.note" class="record-note">{{ record.note }}</text>
            </view>
            <view class="record-action" @tap="deleteRecord(record.id)">
              <text class="delete-text">删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 添加记录弹窗 -->
    <view v-if="showAddDialog" class="dialog-overlay" @tap="showAddDialog = false">
      <view class="dialog-content" @tap.stop>
        <text class="dialog-title">添加喂食记录</text>
        
        <view class="form-item">
          <text class="form-label">食物类型</text>
          <input 
            class="form-input" 
            v-model="newRecord.foodType" 
            placeholder="例如：狗粮、零食"
          />
        </view>
        
        <view class="form-item">
          <text class="form-label">重量(克)</text>
          <input 
            class="form-input" 
            v-model="newRecord.amount" 
            type="number"
            placeholder="请输入重量"
          />
        </view>
        
        <view class="form-item">
          <text class="form-label">备注</text>
          <textarea 
            class="form-textarea" 
            v-model="newRecord.note" 
            placeholder="可选"
          />
        </view>
        
        <view class="dialog-actions">
          <button class="btn btn-cancel" @tap="showAddDialog = false">取消</button>
          <button class="btn btn-confirm" @tap="addRecord">确定</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';

const showAddDialog = ref(false);
const newRecord = ref({
  foodType: '',
  amount: '',
  note: ''
});

const feedingRecords = ref([
  {
    id: 1,
    foodType: '狗粮',
    amount: 250,
    time: '今天 07:15',
    note: '早餐'
  },
  {
    id: 2,
    foodType: '鸡胸肉',
    amount: 100,
    time: '昨天 18:30',
    note: '晚餐加餐'
  },
  {
    id: 3,
    foodType: '狗粮',
    amount: 250,
    time: '昨天 07:00',
    note: ''
  }
]);

const todayFeedings = computed(() => {
  return feedingRecords.value.filter(r => r.time.includes('今天')).length;
});

const todayAmount = computed(() => {
  return feedingRecords.value
    .filter(r => r.time.includes('今天'))
    .reduce((sum, r) => sum + r.amount, 0);
});

const addRecord = () => {
  if (!newRecord.value.foodType || !newRecord.value.amount) {
    uni.showToast({
      title: '请填写必填项',
      icon: 'none'
    });
    return;
  }
  
  const now = new Date();
  const timeStr = `今天 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  
  feedingRecords.value.unshift({
    id: Date.now(),
    foodType: newRecord.value.foodType,
    amount: Number(newRecord.value.amount),
    time: timeStr,
    note: newRecord.value.note
  });
  
  newRecord.value = { foodType: '', amount: '', note: '' };
  showAddDialog.value = false;
  
  uni.showToast({
    title: '添加成功',
    icon: 'success'
  });
};

const deleteRecord = (id) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这条记录吗？',
    success: (res) => {
      if (res.confirm) {
        const index = feedingRecords.value.findIndex(r => r.id === id);
        if (index > -1) {
          feedingRecords.value.splice(index, 1);
          uni.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    }
  });
};
</script>

<style scoped>
.feeding-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

.card {
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.add-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32rpx;
  margin-bottom: 20rpx;
}

.add-icon {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #667eea;
  color: #fff;
  font-size: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
}

.add-text {
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}

.stats-card {
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.stats-title {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 16rpx;
  display: block;
}

.stats-content {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 48rpx;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.stat-divider {
  width: 2rpx;
  height: 80rpx;
  background-color: #eee;
}

.records-section {
  margin-top: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.record-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
}

.record-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 12rpx;
  background-color: #e6f0ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
}

.record-icon image {
  width: 36rpx;
  height: 36rpx;
}

.record-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.record-title {
  font-size: 30rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 8rpx;
}

.record-detail {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 4rpx;
}

.record-note {
  font-size: 24rpx;
  color: #666;
}

.record-action {
  padding: 8rpx 16rpx;
}

.delete-text {
  font-size: 24rpx;
  color: #ff4d4f;
}

.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-content {
  width: 600rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
}

.dialog-title {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 32rpx;
  display: block;
  text-align: center;
}

.form-item {
  margin-bottom: 24rpx;
}

.form-label {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 12rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  border: 2rpx solid #eee;
  border-radius: 8rpx;
  padding: 0 16rpx;
  font-size: 28rpx;
}

.form-textarea {
  width: 100%;
  min-height: 120rpx;
  border: 2rpx solid #eee;
  border-radius: 8rpx;
  padding: 16rpx;
  font-size: 28rpx;
}

.dialog-actions {
  display: flex;
  gap: 16rpx;
  margin-top: 32rpx;
}

.btn {
  flex: 1;
  height: 80rpx;
  border-radius: 8rpx;
  font-size: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-cancel {
  background-color: #f5f5f5;
  color: #666;
}

.btn-confirm {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}
</style>
