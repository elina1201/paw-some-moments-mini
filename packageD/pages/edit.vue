<template>
  <view class="edit-page">
    <!-- 头部 -->
    <view class="header">
      <!-- 状态栏占位 -->
      <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
      
      <view class="header-content">
        <!-- <view class="back-button" @tap="navigateBack">
          <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
        </view> -->
        <text class="header-title">编辑宠物信息</text>
        <view class="save-button" @tap="savePetInfo">
          <text>保存</text>
        </view>
      </view>
    </view>

    <view class="content-container">
      <!-- 头像编辑 -->
      <view class="avatar-section">
        <text class="section-label">宠物头像</text>
        <view class="avatar-edit-container">
          <view class="avatar-preview">
            <image :src="formData.avatar" mode="aspectFill"></image>
          </view>
          <view class="avatar-actions">
            <view class="action-button" @tap="chooseAvatar">
              <image src="/static/images/placeholder.svg" mode="aspectFit"></image>
              <text>更换头像</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 基本信息 -->
      <view class="form-section">
        <text class="section-title">基本信息</text>
        
        <view class="form-item">
          <text class="form-label">宠物名称</text>
          <input 
            class="form-input" 
            v-model="formData.name" 
            placeholder="请输入宠物名称"
            maxlength="20"
          />
        </view>

        <view class="form-item">
          <text class="form-label">品种</text>
          <input 
            class="form-input" 
            v-model="formData.breed" 
            placeholder="请输入宠物品种"
            maxlength="30"
          />
        </view>

        <view class="form-item">
          <text class="form-label">性别</text>
          <view class="gender-selector">
            <view 
              class="gender-option"
              :class="{ active: formData.gender === '公' }"
              @tap="selectGender('公')"
            >
              <text>♂ 公</text>
            </view>
            <view 
              class="gender-option"
              :class="{ active: formData.gender === '母' }"
              @tap="selectGender('母')"
            >
              <text>♀ 母</text>
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">生日</text>
          <picker 
            mode="date" 
            :value="formData.birthday" 
            @change="onBirthdayChange"
            :end="currentDate"
          >
            <view class="picker-input">
              <text :class="{ placeholder: !formData.birthday }">
                {{ formData.birthday || '请选择生日' }}
              </text>
              <image src="/static/images/placeholder.svg" mode="aspectFit" class="picker-icon"></image>
            </view>
          </picker>
        </view>

        <view class="form-item">
          <text class="form-label">领养日</text>
          <picker 
            mode="date" 
            :value="formData.adoptDate" 
            @change="onAdoptDateChange"
            :end="currentDate"
          >
            <view class="picker-input">
              <text :class="{ placeholder: !formData.adoptDate }">
                {{ formData.adoptDate || '请选择领养日' }}
              </text>
              <image src="/static/images/placeholder.svg" mode="aspectFit" class="picker-icon"></image>
            </view>
          </picker>
        </view>

        <view class="form-item">
          <text class="form-label">体重 (kg)</text>
          <input 
            class="form-input" 
            v-model="formData.weight" 
            type="digit"
            placeholder="请输入体重"
          />
        </view>

        <view class="form-item">
          <text class="form-label">位置</text>
          <input 
            class="form-input" 
            v-model="formData.location" 
            placeholder="请输入所在位置"
            maxlength="50"
          />
        </view>
      </view>

      <!-- 性格标签 -->
      <view class="form-section">
        <text class="section-title">性格标签</text>
        <view class="tags-container">
          <view 
            v-for="tag in availableTags" 
            :key="tag"
            class="tag-item"
            :class="{ selected: formData.personality.includes(tag) }"
            @tap="toggleTag(tag)"
          >
            {{ tag }}
          </view>
        </view>
        <text class="tags-hint">最多选择5个标签</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { getStatusBarHeight } from '@/utils/system';

// 获取状态栏高度
const statusBarHeight = ref(getStatusBarHeight());

// 当前日期
const currentDate = ref(new Date().toISOString().split('T')[0]);

// 表单数据
const formData = reactive({
  name: '',
  avatar: '/static/images/placeholder.svg',
  breed: '',
  gender: '公',
  birthday: '',
  weight: '',
  adoptDate: '',
  personality: [],
  location: ''
});

// 可选性格标签
const availableTags = [
  '活泼', '粘人', '贪吃', '安静', '调皮',
  '温顺', '聪明', '胆小', '勇敢', '懒惰',
  '爱玩', '独立', '友好', '警惕', '好奇'
];

// 页面加载时获取数据
onMounted(() => {
  loadPetInfo();
});

// 加载宠物信息
const loadPetInfo = () => {
  try {
    const petInfoStr = uni.getStorageSync('petInfo');
    if (petInfoStr) {
      const petInfo = JSON.parse(petInfoStr);
      Object.assign(formData, petInfo);
    }
  } catch (e) {
    console.error('加载宠物信息失败:', e);
  }
};

// 选择头像
const chooseAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      formData.avatar = res.tempFilePaths[0];
    }
  });
};

// 选择性别
const selectGender = (gender) => {
  formData.gender = gender;
};

// 生日变更
const onBirthdayChange = (e) => {
  formData.birthday = e.detail.value;
};

// 领养日变更
const onAdoptDateChange = (e) => {
  formData.adoptDate = e.detail.value;
};

// 切换标签
const toggleTag = (tag) => {
  const index = formData.personality.indexOf(tag);
  if (index > -1) {
    formData.personality.splice(index, 1);
  } else {
    if (formData.personality.length >= 5) {
      uni.showToast({
        title: '最多选择5个标签',
        icon: 'none'
      });
      return;
    }
    formData.personality.push(tag);
  }
};

// 保存宠物信息
const savePetInfo = () => {
  // 验证必填项
  if (!formData.name.trim()) {
    uni.showToast({
      title: '请输入宠物名称',
      icon: 'none'
    });
    return;
  }

  if (!formData.breed.trim()) {
    uni.showToast({
      title: '请输入宠物品种',
      icon: 'none'
    });
    return;
  }

  // 保存到本地存储
  try {
    uni.setStorageSync('petInfo', JSON.stringify(formData));
    uni.showToast({
      title: '保存成功',
      icon: 'success'
    });
    
    // 延迟返回
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (e) {
    uni.showToast({
      title: '保存失败',
      icon: 'none'
    });
  }
};

// 返回
const navigateBack = () => {
  uni.showModal({
    title: '提示',
    content: '确定要放弃编辑吗？',
    success: (res) => {
      if (res.confirm) {
        uni.navigateBack();
      }
    }
  });
};
</script>

<style scoped>
.edit-page {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 40rpx;
}

/* 头部样式 */
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #fcf2dc;
  border-bottom: 1px solid #f0f0f0;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx;
  height: 88rpx;
}

.back-button {
  width: 70rpx;
  height: 70rpx;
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
  flex: 1;
  text-align: center;
}

.save-button {
  width: 100rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  border-radius: 30rpx;
  color: #fff;
  font-size: 28rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.3);
}

/* 内容容器 */
.content-container {
  padding: 20rpx;
}

/* 头像编辑区域 */
.avatar-section {
  background-color: #fcf2dc;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-label {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 20rpx;
  display: block;
}

.avatar-edit-container {
  display: flex;
  align-items: center;
  gap: 30rpx;
}

.avatar-preview {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 4rpx solid #f0f0f0;
}

.avatar-preview image {
  width: 100%;
  height: 100%;
}

.avatar-actions {
  flex: 1;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 20rpx 30rpx;
  background-color: #f8f9fa;
  border-radius: 12rpx;
}

.action-button image {
  width: 32rpx;
  height: 32rpx;
}

.action-button text {
  font-size: 28rpx;
  color: #333;
}

/* 表单区域 */
.form-section {
  background-color: #fcf2dc;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 30rpx;
  display: block;
}

.form-item {
  margin-bottom: 30rpx;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-label {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  padding: 0 24rpx;
  background-color: #f8f9fa;
  border-radius: 12rpx;
  font-size: 28rpx;
}

/* 性别选择器 */
.gender-selector {
  display: flex;
  gap: 20rpx;
}

.gender-option {
  flex: 1;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #666;
  border: 2rpx solid transparent;
}

.gender-option.active {
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  color: #ff9a76;
  border-color: #ff9a76;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

/* 日期选择器 */
.picker-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80rpx;
  padding: 0 24rpx;
  background-color: #f8f9fa;
  border-radius: 12rpx;
}

.picker-input text {
  font-size: 28rpx;
  color: #333;
}

.picker-input .placeholder {
  color: #999;
}

.picker-icon {
  width: 32rpx;
  height: 32rpx;
}

/* 标签容器 */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.tag-item {
  padding: 12rpx 24rpx;
  background-color: #f8f9fa;
  border-radius: 40rpx;
  font-size: 26rpx;
  color: #666;
  border: 2rpx solid transparent;
}

.tag-item.selected {
  background: linear-gradient(135deg, #fff5ed 0%, #ffe8d6 100%);
  color: #ff9a76;
  border-color: #ff9a76;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

.tags-hint {
  font-size: 24rpx;
  color: #999;
}
</style>
