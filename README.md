# Paw-some Moments - 宠物管理小程序

一个基于uniapp + Vue3的宠物管理小程序，帮助您记录和管理宠物的日常生活。

## 项目特点

- 🐾 宠物档案管理
- 📸 相册记录美好时光
- 🏥 健康档案跟踪
- 📊 数据统计分析
- 🎯 快捷操作入口

## 技术栈

- uniapp + Vue3
- TailwindCSS
- Pinia状态管理

## 安装依赖

```bash
npm install
```

## 开发环境

### 微信小程序开发

1. 构建项目：
```bash
npm run build:mp-weixin
```

2. 在微信开发者工具中打开：
   - 打开微信开发者工具
   - 选择"导入项目"
   - 选择项目目录下的 `dist/dev/mp-weixin` 文件夹
   - 填写正确的AppID（在manifest.json中配置）

### H5开发

```bash
npm run dev:h5
```

## 项目结构

```
src/
├── pages/           # 页面文件
├── components/      # 公共组件
├── static/          # 静态资源
├── App.vue          # 应用入口
└── main.js          # 主配置文件
```

## 配置说明

### manifest.json
- 配置各平台的appid和相关设置
- 微信小程序需要填写正确的appid

### pages.json
- 配置页面路径和窗口样式
- 配置tabBar导航

## 调试指南

请查看 [DEBUGGING.md](DEBUGGING.md) 获取详细的调试指南。

## 运行指南

请查看 [RUN.md](RUN.md) 获取详细的运行指南。

## 注意事项

1. 修改配置文件后需要重新构建项目
2. 静态资源建议放在static目录下
3. 微信开发者工具中需要开启"不校验合法域名"