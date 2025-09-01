# TabBar图标设置指南

## 问题描述

当前项目缺少tabBar图标文件，导致微信小程序开发工具报错：
```
app.json: ["tabBar"]["list"][0]["selectedIconPath"]: "static/tabbar/home-active.png" not found
```

## 临时解决方案

我们已经修改了`app.json`和`pages.json`文件，暂时移除了tabBar图标路径，只使用文本标签。这样可以让小程序正常运行，但没有图标显示。

## 永久解决方案

### 方法1：使用提供的脚本创建图标

1. 运行项目根目录下的`create-tabbar-icons.bat`脚本
   - 这将在`static/tabbar`目录下创建SVG格式的图标文件
   
2. 将SVG图标转换为PNG格式
   - 使用在线工具如[SVG to PNG](https://svgtopng.com/)
   - 或使用图像编辑软件如Adobe Illustrator、Inkscape等
   - 确保导出的PNG图标尺寸为64x64像素

3. 更新配置文件，添加图标路径
   - 编辑`app.json`和`pages.json`文件
   - 为每个tabBar项添加`iconPath`和`selectedIconPath`属性

### 方法2：使用设计资源

1. 从设计资源网站下载适合的图标
   - [Iconfont](https://www.iconfont.cn/)
   - [IconPark](https://iconpark.oceanengine.com/)
   - [Flaticon](https://www.flaticon.com/)

2. 准备以下图标，并保存为PNG格式(64x64像素)
   - 首页图标：`home.png`和`home-active.png`
   - 相册图标：`album.png`和`album-active.png`
   - 健康图标：`health.png`和`health-active.png`
   - 个人资料图标：`profile.png`和`profile-active.png`

3. 将图标文件放入`static/tabbar`目录

4. 更新配置文件，恢复图标路径

## 更新配置文件示例

修改`app.json`和`pages.json`文件中的tabBar配置如下：

```json
"tabBar": {
  "color": "#7A7E83",
  "selectedColor": "#3C7EFF",
  "borderStyle": "black",
  "backgroundColor": "#ffffff",
  "list": [
    {
      "pagePath": "pages/index/index",
      "iconPath": "static/tabbar/home.png",
      "selectedIconPath": "static/tabbar/home-active.png",
      "text": "首页"
    },
    {
      "pagePath": "pages/album/index",
      "iconPath": "static/tabbar/album.png",
      "selectedIconPath": "static/tabbar/album-active.png",
      "text": "相册"
    },
    {
      "pagePath": "pages/health/index",
      "iconPath": "static/tabbar/health.png",
      "selectedIconPath": "static/tabbar/health-active.png",
      "text": "健康"
    },
    {
      "pagePath": "pages/profile/index",
      "iconPath": "static/tabbar/profile.png",
      "selectedIconPath": "static/tabbar/profile-active.png",
      "text": "我的"
    }
  ]
}
```

## 验证方法

添加图标并更新配置文件后，重新运行项目，检查tabBar是否正确显示图标。如果仍有问题，请检查：

1. 图标文件路径是否正确
2. 图标文件格式是否为PNG
3. 图标文件尺寸是否适合(建议64x64像素)