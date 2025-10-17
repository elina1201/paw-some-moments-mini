<template>
  <view class="page">
    <view class="section">
      <text class="section-title">按钮示例</text>
      <view class="button-group">
        <Button variant="default" @click="handleClick">默认按钮</Button>
        <Button variant="outline">轮廓按钮</Button>
        <Button variant="destructive">危险按钮</Button>
        <Button variant="secondary" size="sm">小按钮</Button>
        <Button variant="ghost" size="lg">大按钮</Button>
        <Button variant="default" :disabled="true">禁用按钮</Button>
      </view>
    </view>

    <view class="section">
      <text class="section-title">卡片示例</text>
      <Card>
        <CardHeader>
          <CardTitle>宠物信息</CardTitle>
          <CardDescription>这是一个卡片组件示例</CardDescription>
        </CardHeader>
        <CardContent>
          <view class="pet-info">
            <Avatar 
              src="/static/icons/pet.png" 
              fallbackText="🐕"
              size="lg"
            />
            <view class="info">
              <text class="name">小白</text>
              <text class="breed">金毛犬 · 2岁</text>
            </view>
          </view>
        </CardContent>
        <CardFooter>
          <Button variant="outline" size="sm">编辑</Button>
          <Button variant="default" size="sm">查看详情</Button>
        </CardFooter>
      </Card>
    </view>

    <view class="section">
      <text class="section-title">徽章示例</text>
      <view class="badge-group">
        <Badge variant="default">默认</Badge>
        <Badge variant="success">成功</Badge>
        <Badge variant="warning">警告</Badge>
        <Badge variant="destructive">危险</Badge>
        <Badge variant="outline">轮廓</Badge>
        <Badge variant="secondary">次要</Badge>
      </view>
    </view>

    <view class="section">
      <text class="section-title">输入框示例</text>
      <view class="form">
        <view class="form-item">
          <Label>宠物名称</Label>
          <Input 
            v-model="petName" 
            placeholder="请输入宠物名称"
            type="text"
          />
        </view>
        
        <view class="form-item">
          <Label>年龄</Label>
          <Input 
            v-model="petAge" 
            placeholder="请输入年龄"
            type="number"
          />
        </view>
        
        <view class="form-item">
          <Label>联系电话</Label>
          <Input 
            v-model="phone" 
            placeholder="请输入联系电话"
            type="tel"
          />
        </view>
      </view>
    </view>

    <view class="section">
      <text class="section-title">头像示例</text>
      <view class="avatar-group">
        <Avatar src="/static/icons/pet.png" size="sm" />
        <Avatar src="/static/icons/pet.png" size="default" />
        <Avatar src="/static/icons/pet.png" size="lg" />
        <Avatar src="/static/icons/pet.png" size="xl" />
        <Avatar src="" fallbackText="U" size="default" />
      </view>
    </view>

    <view class="section">
      <text class="section-title">分隔线示例</text>
      <view class="separator-demo">
        <text>内容区域 1</text>
        <Separator orientation="horizontal" />
        <text>内容区域 2</text>
        <Separator orientation="horizontal" />
        <text>内容区域 3</text>
      </view>
    </view>

    <view class="section">
      <text class="section-title">骨架屏示例</text>
      <view class="skeleton-demo">
        <Skeleton width="100%" height="80rpx" />
        <Skeleton width="80%" height="60rpx" />
        <Skeleton width="60%" height="60rpx" />
        <view class="skeleton-row">
          <Skeleton width="120rpx" height="120rpx" :circle="true" />
          <view class="skeleton-col">
            <Skeleton width="200rpx" height="40rpx" />
            <Skeleton width="150rpx" height="40rpx" />
          </view>
        </view>
      </view>
    </view>

    <view class="section">
      <text class="section-title">组合示例 - 宠物列表</text>
      <Card v-for="pet in pets" :key="pet.id" custom-class="pet-card">
        <CardContent>
          <view class="pet-item">
            <Avatar :src="pet.avatar" :fallbackText="pet.name[0]" size="lg" />
            <view class="pet-details">
              <view class="pet-header">
                <text class="pet-name">{{ pet.name }}</text>
                <Badge :variant="pet.status === 'healthy' ? 'success' : 'warning'">
                  {{ pet.status === 'healthy' ? '健康' : '待检查' }}
                </Badge>
              </view>
              <text class="pet-info-text">{{ pet.breed }} · {{ pet.age }}岁</text>
              <Separator orientation="horizontal" custom-class="my-separator" />
              <view class="pet-actions">
                <Button variant="ghost" size="sm" @click="viewPet(pet.id)">查看</Button>
                <Button variant="outline" size="sm" @click="editPet(pet.id)">编辑</Button>
              </view>
            </view>
          </view>
        </CardContent>
      </Card>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import Button from './Button.vue';
import Card from './Card.vue';
import CardHeader from './CardHeader.vue';
import CardTitle from './CardTitle.vue';
import CardDescription from './CardDescription.vue';
import CardContent from './CardContent.vue';
import CardFooter from './CardFooter.vue';
import Badge from './Badge.vue';
import Input from './Input.vue';
import Label from './Label.vue';
import Avatar from './Avatar.vue';
import Separator from './Separator.vue';
import Skeleton from './Skeleton.vue';

const petName = ref('');
const petAge = ref('');
const phone = ref('');

const pets = ref([
  {
    id: 1,
    name: '小白',
    breed: '金毛犬',
    age: 2,
    avatar: '/static/icons/pet.png',
    status: 'healthy'
  },
  {
    id: 2,
    name: '小黑',
    breed: '拉布拉多',
    age: 3,
    avatar: '/static/icons/pet.png',
    status: 'checkup'
  },
  {
    id: 3,
    name: '咪咪',
    breed: '英短',
    age: 1,
    avatar: '/static/icons/pet.png',
    status: 'healthy'
  }
]);

const handleClick = () => {
  uni.showToast({
    title: '按钮被点击',
    icon: 'none'
  });
};

const viewPet = (id) => {
  console.log('查看宠物:', id);
  uni.showToast({
    title: `查看宠物 ${id}`,
    icon: 'none'
  });
};

const editPet = (id) => {
  console.log('编辑宠物:', id);
  uni.showToast({
    title: `编辑宠物 ${id}`,
    icon: 'none'
  });
};
</script>

<style scoped>
.page {
  padding: 32rpx;
  background-color: #f8f8f8;
}

.section {
  margin-bottom: 48rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
  margin-bottom: 24rpx;
  display: block;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.badge-group {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.form {
  background-color: #ffffff;
  padding: 32rpx;
  border-radius: 16rpx;
}

.form-item {
  margin-bottom: 32rpx;
}

.form-item:last-child {
  margin-bottom: 0;
}

.avatar-group {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.separator-demo {
  background-color: #ffffff;
  padding: 32rpx;
  border-radius: 16rpx;
}

.separator-demo text {
  display: block;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666666;
}

.skeleton-demo {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.skeleton-row {
  display: flex;
  gap: 24rpx;
  align-items: center;
}

.skeleton-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.pet-card {
  margin-bottom: 24rpx;
}

.pet-info {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.info {
  flex: 1;
}

.name {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
  display: block;
  margin-bottom: 8rpx;
}

.breed {
  font-size: 26rpx;
  color: #999999;
  display: block;
}

.pet-item {
  display: flex;
  gap: 24rpx;
}

.pet-details {
  flex: 1;
}

.pet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.pet-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
}

.pet-info-text {
  font-size: 26rpx;
  color: #999999;
  display: block;
  margin-bottom: 16rpx;
}

.my-separator {
  margin: 16rpx 0;
}

.pet-actions {
  display: flex;
  gap: 16rpx;
  margin-top: 16rpx;
}
</style>
