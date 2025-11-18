# Paw-some Moments 运行指南

## 🚀 快速开始

### 环境要求
- Node.js >= 14.0.0
- npm >= 6.0.0 或 pnpm >= 7.0.0
- 微信开发者工具（小程序开发）
- HBuilderX（可选，用于可视化开发）

### 安装依赖
```bash
npm install
```

## 📱 运行不同平台

### 1. 微信小程序

#### 开发模式
```bash
# 运行微信小程序开发模式
npm run dev:mp-weixin

# 或使用HBuilderX打开项目，点击运行到微信小程序
```

#### 生产构建
```bash
# 构建微信小程序生产版本
npm run build:mp-weixin

# 构建最终版本（包含优化）
npm run build:final
```

#### 微信小程序配置
1. 打开微信开发者工具
2. 点击"导入项目"
3. 选择项目目录下的 `dist/dev/mp-weixin` 文件夹
4. 填写AppID：`wxc38d62d77b653c1a`
5. 勾选"不校验合法域名"
6. 点击"导入"开始开发

### 2. H5网页

#### 开发模式
```bash
# 启动H5开发服务器
npm run dev:h5

# 访问 http://localhost:3000
```

#### 生产构建
```bash
# 构建H5生产版本
npm run build:h5

# 构建结果在 dist/build/h5 目录
```

### 3. App应用

#### 开发模式
```bash
# 运行App开发模式
npm run dev:app

# 需要使用HBuilderX或Android Studio进行真机调试
```

#### 生产构建
```bash
# 构建App生产版本
npm run build:app

# 构建结果需要导入HBuilderX进行云打包
```

## 🔧 开发环境配置

### 微信小程序开发设置
在 `src/manifest.json` 中配置：
```json
{
  "mp-weixin": {
    "appid": "wxc38d62d77b653c1a",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "enhance": true,
      "postcss": true,
      "minified": true
    }
  }
}
```

### 开发服务器配置
在 `vite.config.ts` 中可以配置开发服务器：
```typescript
export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    open: true
  }
});
```

## 📁 目录结构说明

```
src/                          # 源代码目录
├── pages/                    # 主包页面
│   ├── index/               # 首页
│   ├── album/               # 相册页
│   ├── health/              # 健康页
│   └── profile/             # 个人中心页
├── components/              # 公共组件
│   ├── PetCard.vue         # 宠物卡片组件
│   ├── QuickActions.vue    # 快捷操作组件
│   └── RecentActivities.vue # 最近活动组件
├── stores/                  # 状态管理
│   ├── pet.ts              # 宠物数据管理
│   ├── record.ts           # 记录数据管理
│   ├── health.ts           # 健康数据管理
│   └── album.ts            # 相册数据管理
├── services/               # 业务服务
│   ├── storage.service.ts  # 本地存储服务
│   └── validator.ts        # 数据验证服务
├── types/                  # TypeScript类型定义
├── constants/              # 常量定义
└── utils/                  # 工具函数

packageA/                    # 记录功能分包
└── pages/
    ├── activities.vue      # 全部活动
    ├── feeding.vue         # 喂食记录
    ├── walking.vue         # 散步记录
    └── more.vue            # 更多功能

packageD/                    # 个人功能分包
└── pages/
    └── edit.vue            # 编辑宠物信息

static/                      # 静态资源
├── images/                  # 图片资源
├── icons/                   # 图标资源
└── tabbar/                 # TabBar图标
```

## 🔄 常用命令

### 开发命令
```bash
# 微信小程序开发
npm run dev:mp-weixin

# H5开发
npm run dev:h5

# App开发
npm run dev:app
```

### 构建命令
```bash
# 微信小程序构建
npm run build:mp-weixin

# H5构建
npm run build:h5

# App构建
npm run build:app

# 最终构建（包含优化）
npm run build:final
```

### 其他命令
```bash
# 安装依赖
npm install

# 更新依赖
npm update

# 检查依赖安全
npm audit

# 修复依赖问题
npm audit fix
```

## 🌐 环境变量配置

### 开发环境
创建 `.env.development` 文件：
```env
# API基础URL
VITE_API_BASE_URL=http://localhost:3001/api

# 图片上传URL
VITE_UPLOAD_URL=http://localhost:3001/upload

# 调试模式
VITE_DEBUG=true
```

### 生产环境
创建 `.env.production` 文件：
```env
# API基础URL
VITE_API_BASE_URL=https://api.pawsome.com/api

# 图片上传URL
VITE_UPLOAD_URL=https://api.pawsome.com/upload

# 调试模式
VITE_DEBUG=false
```

## 📊 性能优化

### 1. 分包加载
项目已配置分包加载，主包包含核心页面，功能模块使用分包：
```json
{
  "subPackages": [
    {
      "root": "packageA",
      "name": "records",
      "pages": [...]
    }
  ]
}
```

### 2. 图片优化
- 使用适当的图片格式（PNG/JPG/WebP）
- 压缩图片大小
- 使用懒加载

### 3. 代码优化
- 启用Tree Shaking
- 代码压缩
- 按需引入组件

## 🔍 调试和测试

### 调试指南
参考 [DEBUGGING.md](DEBUGGING.md) 获取详细的调试信息。

### 测试建议
1. **真机测试**: 在不同设备上测试小程序
2. **网络测试**: 测试弱网络环境下的表现
3. **性能测试**: 监控页面加载时间和内存使用
4. **兼容性测试**: 测试不同微信版本和系统版本

## 🚀 部署指南

### 微信小程序部署
1. 完成开发和测试
2. 上传代码到微信后台
3. 提交审核
4. 发布上线

### H5部署
1. 构建生产版本：`npm run build:h5`
2. 将 `dist/build/h5` 目录部署到Web服务器
3. 配置HTTPS（微信小程序要求）

### App部署
1. 使用HBuilderX进行云打包
2. 生成iOS和Android安装包
3. 提交到应用商店

## 📞 技术支持

如遇到问题，请提供以下信息：
- 操作系统和版本
- Node.js版本：`node --version`
- npm版本：`npm --version`
- 错误截图或日志
- 复现步骤

## 🔗 相关链接

- [uni-app官方文档](https://uniapp.dcloud.io/)
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [Vue3官方文档](https://v3.vuejs.org/)
- [TailwindCSS文档](https://tailwindcss.com/)