# 🚀 快速开始指南

## 5 分钟上手 UI 组件

### 第一步：导入组件

在你的页面文件中导入需要的组件：

```vue
<script setup>
import Button from '@/components/ui/Button.vue';
import Card from '@/components/ui/Card.vue';
import Badge from '@/components/ui/Badge.vue';
</script>
```

### 第二步：使用组件

```vue
<template>
  <view class="page">
    <!-- 按钮 -->
    <Button @click="handleClick">点击我</Button>
    
    <!-- 卡片 -->
    <Card>
      <view class="content">卡片内容</view>
    </Card>
    
    <!-- 徽章 -->
    <Badge variant="success">成功</Badge>
  </view>
</template>
```

### 第三步：添加事件处理

```vue
<script setup>
const handleClick = () => {
  uni.showToast({
    title: '按钮被点击了',
    icon: 'success'
  });
};
</script>
```

## 常用组件速查

### 🔘 Button (按钮)
```vue
<!-- 基础用法 -->
<Button @click="handleClick">按钮</Button>

<!-- 不同样式 -->
<Button variant="default">默认</Button>
<Button variant="outline">轮廓</Button>
<Button variant="destructive">危险</Button>

<!-- 不同尺寸 -->
<Button size="sm">小</Button>
<Button size="default">中</Button>
<Button size="lg">大</Button>

<!-- 禁用状态 -->
<Button :disabled="true">禁用</Button>
```

### 📇 Card (卡片)
```vue
<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述文字</CardDescription>
  </CardHeader>
  <CardContent>
    内容区域
  </CardContent>
  <CardFooter>
    <Button>操作</Button>
  </CardFooter>
</Card>
```

### 🏷️ Badge (徽章)
```vue
<Badge variant="default">默认</Badge>
<Badge variant="success">成功</Badge>
<Badge variant="warning">警告</Badge>
<Badge variant="destructive">危险</Badge>
```

### 📝 Input (输入框)
```vue
<template>
  <view>
    <Label>用户名</Label>
    <Input 
      v-model="username" 
      placeholder="请输入用户名"
    />
  </view>
</template>

<script setup>
import { ref } from 'vue';
const username = ref('');
</script>
```

### 👤 Avatar (头像)
```vue
<!-- 有图片 -->
<Avatar src="/static/avatar.png" size="default" />

<!-- 无图片显示文字 -->
<Avatar fallbackText="U" size="lg" />

<!-- 不同尺寸 -->
<Avatar src="/static/avatar.png" size="sm" />
<Avatar src="/static/avatar.png" size="default" />
<Avatar src="/static/avatar.png" size="lg" />
<Avatar src="/static/avatar.png" size="xl" />
```

### ➖ Separator (分隔线)
```vue
<text>内容1</text>
<Separator orientation="horizontal" />
<text>内容2</text>
```

### 💀 Skeleton (骨架屏)
```vue
<!-- 加载状态 -->
<Skeleton width="100%" height="80rpx" />
<Skeleton width="200rpx" height="200rpx" :circle="true" />
```

## 完整示例：宠物卡片

```vue
<template>
  <view class="page">
    <Card>
      <CardContent>
        <view class="pet-card">
          <!-- 头像 -->
          <Avatar 
            src="/static/icons/pet.png" 
            fallbackText="🐕"
            size="lg"
          />
          
          <!-- 信息 -->
          <view class="pet-info">
            <view class="pet-header">
              <text class="pet-name">小白</text>
              <Badge variant="success">健康</Badge>
            </view>
            <text class="pet-breed">金毛犬 · 2岁</text>
            
            <Separator orientation="horizontal" custom-class="my-separator" />
            
            <!-- 操作按钮 -->
            <view class="actions">
              <Button variant="outline" size="sm" @click="handleEdit">
                编辑
              </Button>
              <Button variant="default" size="sm" @click="handleView">
                查看详情
              </Button>
            </view>
          </view>
        </view>
      </CardContent>
    </Card>
  </view>
</template>

<script setup>
import { Card, CardContent } from '@/components/ui';
import Button from '@/components/ui/Button.vue';
import Badge from '@/components/ui/Badge.vue';
import Avatar from '@/components/ui/Avatar.vue';
import Separator from '@/components/ui/Separator.vue';

const handleEdit = () => {
  uni.showToast({ title: '编辑', icon: 'none' });
};

const handleView = () => {
  uni.navigateTo({ url: '/pages/pet/detail' });
};
</script>

<style scoped>
.page {
  padding: 32rpx;
}

.pet-card {
  display: flex;
  gap: 24rpx;
}

.pet-info {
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
  color: #333;
}

.pet-breed {
  font-size: 26rpx;
  color: #999;
  display: block;
  margin-bottom: 16rpx;
}

.my-separator {
  margin: 16rpx 0;
}

.actions {
  display: flex;
  gap: 16rpx;
  margin-top: 16rpx;
}
</style>
```

## 🎨 自定义样式

### 方法 1: 使用 customClass
```vue
<Button custom-class="my-button">按钮</Button>

<style>
.my-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
```

### 方法 2: 使用 ::v-deep
```vue
<Card>
  <view class="custom-content">内容</view>
</Card>

<style scoped>
::v-deep .card {
  background-color: #f0f0f0;
}
</style>
```

## 📱 在实际页面中使用

### 示例：首页
```vue
<!-- pages/index/index.vue -->
<template>
  <view class="page">
    <!-- 顶部卡片 -->
    <Card custom-class="welcome-card">
      <CardContent>
        <view class="welcome">
          <Avatar src="/static/user.png" size="lg" />
          <view class="welcome-text">
            <text class="greeting">你好，主人！</text>
            <text class="subtitle">今天也要好好照顾宠物哦</text>
          </view>
        </view>
      </CardContent>
    </Card>

    <!-- 快捷操作 -->
    <view class="quick-actions">
      <Button variant="default" @click="addPet">
        添加宠物
      </Button>
      <Button variant="outline" @click="viewRecords">
        查看记录
      </Button>
    </view>

    <!-- 宠物列表 -->
    <view class="pet-list">
      <Card v-for="pet in pets" :key="pet.id">
        <CardContent>
          <view class="pet-item">
            <Avatar :src="pet.avatar" size="default" />
            <view class="pet-details">
              <text class="name">{{ pet.name }}</text>
              <Badge :variant="pet.healthy ? 'success' : 'warning'">
                {{ pet.healthy ? '健康' : '待检查' }}
              </Badge>
            </view>
          </view>
        </CardContent>
      </Card>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { Card, CardContent } from '@/components/ui';
import Button from '@/components/ui/Button.vue';
import Badge from '@/components/ui/Badge.vue';
import Avatar from '@/components/ui/Avatar.vue';

const pets = ref([
  { id: 1, name: '小白', avatar: '/static/pet1.png', healthy: true },
  { id: 2, name: '小黑', avatar: '/static/pet2.png', healthy: false }
]);

const addPet = () => {
  uni.navigateTo({ url: '/pages/pet/add' });
};

const viewRecords = () => {
  uni.navigateTo({ url: '/pages/records/index' });
};
</script>
```

## ✅ 检查清单

使用组件前确保：

- [ ] 已导入需要的组件
- [ ] 组件名称拼写正确
- [ ] Props 传递正确
- [ ] 事件处理函数已定义
- [ ] 样式路径正确（rpx 单位）

## 🆘 常见问题

### Q: 组件不显示？
A: 检查是否正确导入组件，路径是否正确

### Q: 样式不生效？
A: 确保使用 rpx 单位，检查是否有 scoped 样式冲突

### Q: 图片不显示？
A: 检查图片路径，确保图片在 static 目录下

### Q: 点击事件无效？
A: 确保使用 @click 而不是 onClick，检查事件处理函数是否定义

## 📚 更多资源

- 详细文档：查看 `README.md`
- 完整示例：查看 `USAGE_EXAMPLE.vue`
- 转换说明：查看 `CONVERSION_SUMMARY.md`

---

现在你可以开始使用这些组件了！🎉
