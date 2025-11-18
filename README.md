# paw-some-moments-mini

宠物日记小程序（Paw-some Moments）：用于记录宠物的日常活动、健康档案与相册照片，支持微信小程序与 H5 构建，并提供配套后端 API。

## 功能特性
- 宠物管理：创建、编辑、删除宠物信息
- 活动记录：喂食、散步、洗澡、美容、训练、玩耍等日常记录
- 健康档案：疫苗、体重、医疗记录维护
- 相册管理：照片上传、信息编辑、删除与列表展示
- 用户认证：注册、登录、`Bearer Token` 鉴权
- 统一 API 封装：自动附加认证头、错误提示与图片地址拼接

## 技术栈
- 前端：`uni-app (Vue 3)`、`pinia`、`@dcloudio/vite-plugin-uni`、`vite`、`tailwindcss`
- 后端：`Express` + `TypeScript`，`cors`、`helmet`、`morgan`、`multer`、`jsonwebtoken`、`bcryptjs`、`dotenv`

## 目录结构（简要）
```
src/                前端源代码（页面、组件、stores、services、utils 等）
static/             静态资源（images、icons 等）
server/             后端服务（TypeScript，Express 路由与中间件）
  └─ src/
      ├─ routes/   auth、pets、records、health、album 等接口
      ├─ middlewares/  鉴权与错误处理中间件
      ├─ config.ts     环境配置
      ├─ db.ts         JSON 文件数据库读写
      └─ index.ts      应用入口
build-mp-weixin.js  微信小程序构建脚本（生产）
build-final.js      多平台最终构建与报告脚本
RUN.md              运行与平台开发详细指南
DEBUGGING.md        调试与排错指南
```

## 快速开始
### 环境要求
- Node.js ≥ 14
- 微信开发者工具（开发/预览小程序）

### 安装依赖
```bash
npm install
cd server && npm install
```

### 启动后端
在项目根目录：
```bash
npm run dev:server     # ts-node 直接运行开发模式（默认端口 3001）
npm run build:server   # 编译到 server/dist
npm run start:server   # 生产模式运行
```
或在 `server/` 目录：
```bash
npm run dev
npm run build
npm run start
```

### 启动前端（开发）
```bash
npm run dev:mp-weixin  # 微信小程序开发
npm run dev:h5         # H5 开发
npm run dev:app        # App 开发（可选）
```

### 构建前端（生产）
```bash
npm run build:mp-weixin  # 构建微信小程序
npm run build:h5         # 构建 H5
npm run build:app        # 构建 App（可选）
npm run build:final      # 汇总构建与生成报告
```

### 微信开发者工具导入
- 构建后导入 `dist/dev/mp-weixin`（开发）或 `dist/build/mp-weixin`（生产）
- 可在项目或微信工具中配置 `AppID` 与合法域名校验等选项

## 环境变量
### 前端（`src/services/api.service.ts`）
- `VITE_API_BASE_URL`：API 基础地址，默认 `http://localhost:3001/api`
  - 图片完整地址拼接默认使用 `http://localhost:3001`

可在根目录创建：
```env
# .env.development
VITE_API_BASE_URL=http://localhost:3001/api

# .env.production
VITE_API_BASE_URL=https://your-domain.com/api
```

### 后端（`server/src/config.ts`）
- `PORT`（默认 `3001`）
- `JWT_SECRET`（默认 `'pawsome-secret'`）
- `UPLOAD_DIR`（默认 `server/uploads`）
- `DATABASE_FILE`（默认 `server/data/db.json`）

在 `server/.env` 中示例：
```env
PORT=3001
JWT_SECRET=replace-with-your-secret
UPLOAD_DIR=server/uploads
DATABASE_FILE=server/data/db.json
```

## API 概览
- 基础路径：`/api`
- 静态文件：`/uploads/*`

### 认证（`/api/auth`）
- `POST /register` 注册（返回 `token` 与用户信息）
- `POST /login` 登录（返回 `token` 与用户信息）
- `GET /me` 当前用户信息（需 `Authorization: Bearer <token>`）

### 宠物（`/api/pets`，需鉴权）
- `GET /` 列表
- `POST /` 创建
- `PUT /:id` 更新
- `DELETE /:id` 删除

### 活动记录（`/api/records`，需鉴权）
- `GET /` 列表，支持查询 `petId`、`type`
- `POST /` 创建
- `PUT /:id` 更新
- `DELETE /:id` 删除

### 健康（`/api/health`，需鉴权）
- 疫苗：`GET /vaccines?petId=`、`POST /vaccines`
- 体重：`GET /weights?petId=`、`POST /weights`
- 医疗：`GET /medicals?petId=`、`POST /medicals`

### 相册（`/api/album`，需鉴权）
- 照片：`GET /photos?petId=`、`POST /photos`
- 上传：`POST /photos/upload`（表单字段名 `file`，返回 `url`）
- 更新/删除：`PUT /photos/:id`、`DELETE /photos/:id`

## 常见问题与调试
- 详见 `DEBUGGING.md`
- 运行与平台配置详见 `RUN.md`

## 许可
MIT

