# Paw-some Moments 小程序

这是一个使用 uniapp + Vue 3 开发的宠物管理小程序，帮助宠物主人记录宠物的日常生活、健康状况和成长历程。

## 项目结构

```
├── components/           # 组件目录
│   ├── PetCard.vue       # 宠物卡片组件
│   ├── QuickActions.vue  # 快捷操作组件
│   └── RecentActivities.vue # 最近活动组件
├── pages/                # 页面目录
│   ├── album/            # 相册页面
│   ├── health/           # 健康页面
│   ├── index/            # 首页
│   └── profile/          # 个人资料页面
├── static/               # 静态资源
│   ├── icons/            # 图标文件
│   ├── images/           # 图片文件
│   └── tabbar/           # 底部导航图标
├── App.vue               # 应用入口组件
├── main.js              # 应用入口文件
├── manifest.json        # 应用配置文件
├── pages.json           # 页面配置文件
└── README.md            # 项目说明
```

## 功能特点

- **首页**：展示宠物基本信息、快捷操作和最近活动
- **相册**：记录宠物的照片，支持按标签筛选和时间轴查看
- **健康**：管理宠物的疫苗、体重、病历和健康提醒
- **个人资料**：展示宠物详细信息、成就和设置选项

## 开发环境设置

1. 安装依赖：

```bash
npm install
```

2. 运行开发服务器（H5版本）：

```bash
npm run dev:h5
```

3. 运行微信小程序开发版：

```bash
npm run dev:mp-weixin
```

4. 构建微信小程序生产版：

```bash
npm run build:mp-weixin
```

## 静态资源

在运行项目前，请确保已添加必要的静态资源文件。详细说明请参考 `static/README.md`。

## 技术栈

- Vue 3 - 前端框架
- uniapp - 跨平台开发框架
- Pinia - 状态管理
- Tailwind CSS - 样式工具

## 注意事项

- 本项目使用 Vue 3 的 Composition API
- 页面样式使用了 uniapp 的 rpx 单位，确保在不同设备上有一致的显示效果
- 项目中的数据目前为模拟数据，实际使用时需要连接后端API

## 后续开发计划

- [ ] 添加数据持久化功能
- [ ] 实现用户登录和注册
- [ ] 添加社区功能，允许用户分享宠物照片和经验
- [ ] 优化页面动画和交互体验