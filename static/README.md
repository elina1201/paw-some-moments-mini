# 静态资源说明

## 解决tabBar图标缺失问题

要解决当前的tabBar图标缺失错误，您需要在`static/tabbar`目录中添加以下图标文件：

### 必须添加的tabBar图标

1. **首页图标**
   - `home.png` (默认状态图标)
   - `home-active.png` (选中状态图标)
   - 建议使用房屋图标，尺寸64x64像素

2. **相册图标**
   - `album.png`
   - `album-active.png`
   - 建议使用相册或图片图标

3. **健康图标**
   - `health.png`
   - `health-active.png`
   - 建议使用心跳或医疗图标

4. **我的图标**
   - `profile.png`
   - `profile-active.png`
   - 建议使用用户头像图标

## 快速解决方案

1. **使用默认图标**:
   - 从[这个GitHub仓库](https://github.com/example/tabbar-icons)下载预制的tabBar图标
   - 将下载的图标放入`static/tabbar`目录

2. **自定义图标**:
   - 访问[Iconfont](https://www.iconfont.cn/)搜索以下关键词：
     - "home"、"album"、"health"、"user"
   - 下载PNG格式图标，64x64像素
   - 对于选中状态图标，可以修改颜色或添加选中效果

3. **临时解决方案**:
   - 创建空白图片暂时替代：
   ```bash
   mkdir -p static/tabbar
   convert -size 64x64 xc:white static/tabbar/home.png
   convert -size 64x64 xc:blue static/tabbar/home-active.png
   # 对其他图标重复类似操作
   ```

## 图标规范

- 格式: PNG
- 尺寸: 64x64像素
- 颜色: 
  - 默认状态: 灰色 (#7A7E83)
  - 选中状态: 蓝色 (#3C7EFF)
- 命名: 必须与pages.json中的路径完全一致

## 验证方法

添加图标后，运行以下命令检查：
```bash
ls static/tabbar/
```
应该能看到8个图标文件：
- home.png, home-active.png
- album.png, album-active.png
- health.png, health-active.png
- profile.png, profile-active.png