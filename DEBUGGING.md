# Paw-some Moments 调试指南

## 🐾 开发环境调试

### 微信小程序调试

#### 1. 开发工具设置
- 打开微信开发者工具
- 导入项目目录：`dist/dev/mp-weixin`
- 设置AppID：`wxc38d62d77b653c1a`
- 勾选"不校验合法域名"选项

#### 2. 常见问题排查

##### 页面空白或加载失败
```bash
# 检查构建是否成功
npm run build:mp-weixin

# 检查控制台错误信息
# 在微信开发者工具中查看Console面板
```

##### 数据加载失败
- 检查网络请求是否被拦截
- 确认本地存储数据格式正确
- 查看Storage面板中的数据状态

##### 样式问题
- 检查TailwindCSS是否正确引入
- 确认样式文件路径正确
- 检查rpx单位使用是否规范

#### 3. 调试技巧

##### 控制台调试
```javascript
// 在代码中添加调试信息
console.log('[Debug] 当前宠物数据:', petData);
console.error('[Error] 加载失败:', error);

// 使用uni-app调试API
uni.getSystemInfo({
  success: (res) => {
    console.log('系统信息:', res);
  }
});
```

##### 本地存储调试
```javascript
// 查看本地存储数据
const petData = uni.getStorageSync('pets');
console.log('本地宠物数据:', petData);

// 清除特定存储
uni.removeStorageSync('current_pet_id');

// 清空所有存储（谨慎使用）
uni.clearStorageSync();
```

### H5调试

#### 1. 浏览器调试
```bash
# 启动H5开发服务器
npm run dev:h5

# 在浏览器中打开 http://localhost:3000
```

#### 2. 移动端调试
- 使用Chrome DevTools的远程调试功能
- 在手机浏览器中访问开发服务器地址
- 使用VConsole进行移动端调试

## 🔧 常见错误及解决方案

### 1. 构建错误

#### 错误：`Module not found`
**原因**: 依赖包缺失或路径错误
**解决**:
```bash
npm install
# 或
npm install @dcloudio/uni-app
```

#### 错误：`Cannot read property 'xxx' of undefined`
**原因**: 数据未初始化或异步加载问题
**解决**:
```javascript
// 添加空值检查
const petName = pet?.name || '默认名称';

// 使用v-if确保数据加载完成
<view v-if="pet">{{ pet.name }}</view>
```

### 2. 运行时错误

#### 错误：`Page not found`
**原因**: 页面路径配置错误
**解决**:
- 检查`pages.json`中的路径配置
- 确认页面文件是否存在
- 检查大小写是否匹配

#### 错误：`Storage error`
**原因**: 本地存储操作失败
**解决**:
```javascript
try {
  uni.setStorageSync('key', data);
} catch (error) {
  console.error('存储失败:', error);
  uni.showToast({
    title: '保存失败',
    icon: 'error'
  });
}
```

### 3. 样式问题

#### 错误：`样式不生效`
**原因**: TailwindCSS配置问题或样式冲突
**解决**:
- 检查`tailwind.config.js`配置
- 确认样式文件引入顺序
- 检查样式优先级

#### 错误：`rpx单位无效`
**原因**: 样式作用域或编译问题
**解决**:
```css
/* 使用全局样式 */
<style>
.global-style {
  width: 750rpx;
}
</style>

/* 或使用px转换 */
<style scoped>
.local-style {
  width: 375px; /* 相当于750rpx */
}
</style>
```

## 📱 平台特定调试

### 微信小程序
- **网络请求**: 需要在小程序管理后台配置合法域名
- **图片加载**: 确保图片URL在微信小程序中可访问
- **权限问题**: 检查app.json中的权限配置

### App平台
- **原生插件**: 检查原生插件是否正确配置
- **权限申请**: 确认Android权限在manifest中声明
- **原生模块**: 检查原生模块的调用方式

## 🧪 测试建议

### 1. 单元测试
```javascript
// 测试工具函数
function testCalculateAge() {
  const age = calculateAge('2020-01-01');
  console.assert(age.includes('岁'), '年龄计算失败');
}
```

### 2. 集成测试
- 测试完整的用户操作流程
- 验证数据流转的正确性
- 检查异常情况的处理

### 3. 性能测试
- 监控页面加载时间
- 检查内存使用情况
- 优化大数据列表渲染

## 📊 调试工具推荐

### 微信开发者工具
- **Console面板**: 查看日志和错误信息
- **Network面板**: 监控网络请求
- **Storage面板**: 查看本地存储数据
- **AppData面板**: 查看页面数据状态

### 浏览器调试
- **Vue DevTools**: 调试Vue组件状态
- **Elements面板**: 检查DOM结构和样式
- **Network面板**: 分析网络性能
- **Performance面板**: 性能分析

## 🚨 错误上报

### 客户端错误收集
```javascript
// 全局错误处理
uni.onError((error) => {
  console.error('全局错误:', error);
  // 上报错误到服务器
  reportError(error);
});

// Promise错误处理
uni.onUnhandledRejection((res) => {
  console.error('Promise错误:', res.reason);
  reportError(res.reason);
});
```

### 错误上报实现
```javascript
function reportError(error) {
  const errorInfo = {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    platform: uni.getSystemInfoSync().platform,
    version: uni.getSystemInfoSync().version
  };
  
  // 发送到后端错误收集接口
  uni.request({
    url: 'https://your-api.com/error-report',
    method: 'POST',
    data: errorInfo,
    fail: (err) => {
      console.error('错误上报失败:', err);
    }
  });
}
```

## 💡 最佳实践

1. **日志分级**: 使用console.log/info/warn/error进行日志分级
2. **错误边界**: 在关键组件添加错误捕获
3. **数据验证**: 对输入数据进行严格验证
4. **性能监控**: 监控关键性能指标
5. **用户反馈**: 提供友好的错误提示信息

## 📞 技术支持

如遇到无法解决的问题，请提供以下信息：
- 错误截图或日志
- 复现步骤
- 开发环境信息（微信开发者工具版本、HBuilderX版本等）
- 相关代码片段