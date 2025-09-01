@echo off
echo 创建tabBar图标目录...
mkdir static\tabbar 2>nul

echo 创建空白图标文件...
echo 注意：这些是临时图标，建议稍后替换为正式图标

REM 创建首页图标
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<path d="M32 16 L16 32 L16 48 L28 48 L28 36 L36 36 L36 48 L48 48 L48 32 L32 16 Z" fill="#7A7E83"/^>^</svg^> > static\tabbar\home.svg
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<path d="M32 16 L16 32 L16 48 L28 48 L28 36 L36 36 L36 48 L48 48 L48 32 L32 16 Z" fill="#3C7EFF"/^>^</svg^> > static\tabbar\home-active.svg

REM 创建相册图标
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<rect x="16" y="16" width="32" height="32" rx="2" fill="none" stroke="#7A7E83" stroke-width="2"/^>^<circle cx="24" cy="24" r="3" fill="#7A7E83"/^>^<path d="M16 40 L24 32 L32 40 L48 24 L48 46 L16 46 Z" fill="#7A7E83"/^>^</svg^> > static\tabbar\album.svg
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<rect x="16" y="16" width="32" height="32" rx="2" fill="none" stroke="#3C7EFF" stroke-width="2"/^>^<circle cx="24" cy="24" r="3" fill="#3C7EFF"/^>^<path d="M16 40 L24 32 L32 40 L48 24 L48 46 L16 46 Z" fill="#3C7EFF"/^>^</svg^> > static\tabbar\album-active.svg

REM 创建健康图标
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<path d="M32 16 C20 16 16 24 16 32 C16 48 32 48 32 48 C32 48 48 48 48 32 C48 24 44 16 32 16 Z M28 28 L28 32 L24 32 L24 36 L28 36 L28 40 L32 40 L32 36 L36 36 L36 32 L32 32 L32 28 Z" fill="#7A7E83"/^>^</svg^> > static\tabbar\health.svg
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<path d="M32 16 C20 16 16 24 16 32 C16 48 32 48 32 48 C32 48 48 48 48 32 C48 24 44 16 32 16 Z M28 28 L28 32 L24 32 L24 36 L28 36 L28 40 L32 40 L32 36 L36 36 L36 32 L32 32 L32 28 Z" fill="#3C7EFF"/^>^</svg^> > static\tabbar\health-active.svg

REM 创建我的图标
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<circle cx="32" cy="24" r="8" fill="#7A7E83"/^>^<path d="M20 48 C20 40 26 36 32 36 C38 36 44 40 44 48 L20 48 Z" fill="#7A7E83"/^>^</svg^> > static\tabbar\profile.svg
echo ^<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg"^>^<circle cx="32" cy="24" r="8" fill="#3C7EFF"/^>^<path d="M20 48 C20 40 26 36 32 36 C38 36 44 40 44 48 L20 48 Z" fill="#3C7EFF"/^>^</svg^> > static\tabbar\profile-active.svg

echo SVG图标文件已创建。请使用图像编辑工具将SVG转换为PNG格式。
echo 或者使用在线转换工具，如：https://svgtopng.com/

echo 完成后，请修改app.json和pages.json文件，添加图标路径。

pause