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
        
        <!-- 加载状态 -->
        <view v-if="loading" class="loading-state">
          <view class="loading-spinner"></view>
          <text class="loading-text">加载中...</text>
        </view>
        
        <!-- 空状态 -->
        <view v-else-if="feedingRecords.length === 0" class="empty-state card">
          <image src="/static/images/empty-record.svg" class="empty-icon" mode="aspectFit"></image>
          <text class="empty-text">还没有喂食记录</text>
          <text class="empty-hint">点击上方按钮添加第一条记录吧</text>
        </view>
        
        <!-- 记录列表 -->
        <view v-else class="records-list">
          <view 
            v-for="record in feedingRecords" 
            :key="record.id" 
            class="record-item card"
          >
            <view class="record-icon">
              <image src="/static/images/pet-avatar.jpg" mode="aspectFit"></image>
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
          <button class="btn btn-cancel" @tap="showAddDialog = false" :disabled="submitting">取消</button>
          <button class="btn btn-confirm" @tap="addRecord" :disabled="submitting">
            {{ submitting ? '提交中...' : '确定' }}
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { usePetStore } from '@/stores/pet-api';
import { useRecordStore } from '@/stores/record-api';
import { RECORD_TYPES } from '@/constants';

// 使用 Store
const petStore = usePetStore();
const recordStore = useRecordStore();

// 状态
const showAddDialog = ref(false);
const loading = ref(false);
const submitting = ref(false);

const newRecord = ref({
  foodType: '',
  amount: '',
  note: ''
});

// 计算属性 - 喂食记录
const feedingRecords = computed(() => {
  if (!petStore.currentPet) return [];
  
  return recordStore.getRecordsByType(RECORD_TYPES.FEEDING)
    .filter(r => r.petId === petStore.currentPet.id)
    .sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateB.getTime() - dateA.getTime();
    })
    .map(r => ({
      id: r.id,
      foodType: r.foodType,
      amount: r.amount,
      time: formatTime(r.date, r.time),
      note: r.note || ''
    }));
});

// 计算属性 - 今日统计
const todayFeedings = computed(() => {
  if (!petStore.currentPet) return 0;
  
  const stats = recordStore.getStatistics(
    petStore.currentPet.id,
    RECORD_TYPES.FEEDING,
    'day'
  );
  
  return stats.today;
});

const todayAmount = computed(() => {
  if (!petStore.currentPet) return 0;
  
  const stats = recordStore.getStatistics(
    petStore.currentPet.id,
    RECORD_TYPES.FEEDING,
    'day'
  );
  
  return stats.todayAmount || 0;
});

// 格式化时间
function formatTime(date, time) {
  const recordDate = new Date(date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (recordDate.toDateString() === today.toDateString()) {
    return `今天 ${time}`;
  } else if (recordDate.toDateString() === yesterday.toDateString()) {
    return `昨天 ${time}`;
  } else {
    return `${date} ${time}`;
  }
}

// 添加记录
async function addRecord() {
  if (!newRecord.value.foodType || !newRecord.value.amount) {
    uni.showToast({
      title: '请填写必填项',
      icon: 'none'
    });
    return;
  }
  
  if (!petStore.currentPet) {
    uni.showToast({
      title: '请先添加宠物',
      icon: 'none'
    });
    return;
  }
  
  submitting.value = true;
  
  try {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    await recordStore.addRecord({
      petId: petStore.currentPet.id,
      type: RECORD_TYPES.FEEDING,
      date: dateStr,
      time: timeStr,
      foodType: newRecord.value.foodType,
      amount: Number(newRecord.value.amount),
      note: newRecord.value.note
    });
    
    newRecord.value = { foodType: '', amount: '', note: '' };
    showAddDialog.value = false;
  } catch (error) {
    console.error('添加记录失败:', error);
  } finally {
    submitting.value = false;
  }
}

// 删除记录
async function deleteRecord(id) {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这条记录吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          await recordStore.deleteRecord(id);
        } catch (error) {
          console.error('删除记录失败:', error);
        }
      }
    }
  });
}

// 加载数据
async function loadData() {
  if (!petStore.currentPet) {
    await petStore.loadPets();
  }
  
  if (petStore.currentPet) {
    loading.value = true;
    try {
      await recordStore.loadRecords(petStore.currentPet.id, RECORD_TYPES.FEEDING);
    } catch (error) {
      console.error('加载记录失败:', error);
    } finally {
      loading.value = false;
    }
  }
}

// 页面加载时获取数据
onMounted(() => {
  loadData();
});
</script>

<style scoped>
.feeding-page {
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

.card {
  background: #fcf2dc;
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
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  color: #fff;
  font-size: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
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
  font-weight: 700;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  border-radius: 18rpx;
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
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
  background: #fcf2dc;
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
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  color: #fff;
  box-shadow: 0 8rpx 16rpx rgba(255, 154, 118, 0.3);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
}

.loading-spinner {
  width: 60rpx;
  height: 60rpx;
  border: 4rpx solid rgba(255, 154, 118, 0.2);
  border-top-color: #ff9a76;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-top: 20rpx;
  font-size: 26rpx;
  color: #999;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
}

.empty-icon {
  width: 180rpx;
  height: 180rpx;
  margin-bottom: 24rpx;
  opacity: 0.5;
}

.empty-text {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.empty-hint {
  font-size: 24rpx;
  color: #999;
}
</style>
