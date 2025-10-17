# UI Components - uniapp + Vue3

这些组件已从 React/TSX 转换为 uniapp + Vue3 语法，适用于微信小程序。

## 已转换的组件

### 基础组件
- **Button** - 按钮组件，支持多种样式和尺寸
- **Input** - 输入框组件
- **Label** - 标签组件
- **Badge** - 徽章组件
- **Avatar** - 头像组件

### 布局组件
- **Card** - 卡片容器
- **CardHeader** - 卡片头部
- **CardTitle** - 卡片标题
- **CardDescription** - 卡片描述
- **CardContent** - 卡片内容
- **CardFooter** - 卡片底部
- **Separator** - 分隔线

### 反馈组件
- **Skeleton** - 骨架屏加载组件

## 使用示例

### Button 按钮
```vue
<template>
  <Button variant="default" size="default" @click="handleClick">
    点击我
  </Button>
  
  <Button variant="outline" size="sm">小按钮</Button>
  <Button variant="destructive" size="lg">大按钮</Button>
</template>

<script setup>
import Button from '@/components/ui/Button.vue';

const handleClick = () => {
  console.log('按钮被点击');
};
</script>
```

### Card 卡片
```vue
<template>
  <Card>
    <CardHeader>
      <CardTitle>卡片标题</CardTitle>
      <CardDescription>这是卡片描述</CardDescription>
    </CardHeader>
    <CardContent>
      <text>卡片内容</text>
    </CardContent>
    <CardFooter>
      <Button>操作</Button>
    </CardFooter>
  </Card>
</template>

<script setup>
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui';
import Button from '@/components/ui/Button.vue';
</script>
```

### Input 输入框
```vue
<template>
  <view>
    <Label>用户名</Label>
    <Input 
      v-model="username" 
      placeholder="请输入用户名"
      type="text"
    />
  </view>
</template>

<script setup>
import { ref } from 'vue';
import Input from '@/components/ui/Input.vue';
import Label from '@/components/ui/Label.vue';

const username = ref('');
</script>
```

### Badge 徽章
```vue
<template>
  <Badge variant="default">默认</Badge>
  <Badge variant="success">成功</Badge>
  <Badge variant="warning">警告</Badge>
  <Badge variant="destructive">危险</Badge>
</template>

<script setup>
import Badge from '@/components/ui/Badge.vue';
</script>
```

### Avatar 头像
```vue
<template>
  <Avatar 
    src="/static/avatar.png" 
    fallbackText="U"
    size="default"
  />
</template>

<script setup>
import Avatar from '@/components/ui/Avatar.vue';
</script>
```

### Skeleton 骨架屏
```vue
<template>
  <view>
    <Skeleton width="100%" height="80rpx" />
    <Skeleton width="200rpx" height="200rpx" :circle="true" />
  </view>
</template>

<script setup>
import Skeleton from '@/components/ui/Skeleton.vue';
</script>
```

### Separator 分隔线
```vue
<template>
  <view>
    <text>内容1</text>
    <Separator orientation="horizontal" />
    <text>内容2</text>
  </view>
</template>

<script setup>
import Separator from '@/components/ui/Separator.vue';
</script>
```

## 组件属性说明

### Button Props
- `variant`: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
- `size`: 'default' | 'sm' | 'lg' | 'icon'
- `disabled`: boolean

### Badge Props
- `variant`: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'

### Avatar Props
- `src`: 图片地址
- `fallbackText`: 加载失败时显示的文本
- `size`: 'sm' | 'default' | 'lg' | 'xl'

### Input Props
- `modelValue`: 绑定值
- `type`: 'text' | 'number' | 'idcard' | 'digit' | 'tel' | 'safe-password' | 'nickname'
- `placeholder`: 占位文本
- `disabled`: 是否禁用
- `maxlength`: 最大长度

### Skeleton Props
- `width`: 宽度
- `height`: 高度
- `circle`: 是否圆形

### Separator Props
- `orientation`: 'horizontal' | 'vertical'

## 注意事项

1. **rpx 单位**: 所有尺寸使用 rpx 单位，适配不同屏幕
2. **微信小程序限制**: 某些 CSS 属性在小程序中不支持，已做适配
3. **图片路径**: 使用相对路径或绝对路径引用图片
4. **事件处理**: 使用 Vue3 的 emit 方式处理事件

## 与原 TSX 组件的区别

1. 移除了 Radix UI 依赖（小程序不支持）
2. 移除了 class-variance-authority（使用计算属性替代）
3. 使用 uniapp 的 view、button、input 等组件
4. 样式使用 rpx 单位而非 rem/px
5. 简化了部分复杂交互（适配小程序环境）
