/**
 * 验证图片显示问题修复
 */
const fs = require('fs');
const path = require('path');

console.log('=== 验证图片显示问题修复 ===\n');

// 1. 检查源文件
console.log('1. 检查源文件...');
const staticPath = path.join(__dirname, 'static');
if (fs.existsSync(staticPath)) {
  console.log('  ✓ static 目录存在');
  
  const dirs = ['icons', 'images', 'tabbar'];
  dirs.forEach(dir => {
    const dirPath = path.join(staticPath, dir);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      console.log(`  ✓ static/${dir} (${files.length} 个文件)`);
    } else {
      console.log(`  ✗ static/${dir} 不存在`);
    }
  });
} else {
  console.log('  ✗ static 目录不存在');
}

// 2. 检查 pages.json 配置
console.log('\n2. 检查 pages.json 配置...');
const pagesJsonPath = path.join(__dirname, 'src', 'pages.json');
if (fs.existsSync(pagesJsonPath)) {
  const pagesJson = JSON.parse(fs.readFileSync(pagesJsonPath, 'utf-8'));
  if (pagesJson.tabBar && pagesJson.tabBar.list) {
    const hasIcons = pagesJson.tabBar.list.every(item => item.iconPath && item.selectedIconPath);
    if (hasIcons) {
      console.log('  ✓ tabBar 配置包含所有图标路径');
      pagesJson.tabBar.list.forEach(item => {
        console.log(`    - ${item.text}: ${item.iconPath}`);
      });
    } else {
      console.log('  ✗ tabBar 配置缺少图标路径');
    }
  }
}

// 3. 检查 vite.config.ts
console.log('\n3. 检查 vite.config.ts...');
const viteConfigPath = path.join(__dirname, 'vite.config.ts');
if (fs.existsSync(viteConfigPath)) {
  const viteConfig = fs.readFileSync(viteConfigPath, 'utf-8');
  if (viteConfig.includes('copy-static') && viteConfig.includes('copyDir')) {
    console.log('  ✓ vite.config.ts 包含 static 复制插件');
  } else {
    console.log('  ✗ vite.config.ts 缺少 static 复制插件');
  }
}

// 4. 检查打包输出（如果存在）
console.log('\n4. 检查打包输出...');
const distPath = path.join(__dirname, 'dist', 'dev', 'mp-weixin');
if (fs.existsSync(distPath)) {
  console.log('  ✓ 打包输出目录存在');
  
  const distStaticPath = path.join(distPath, 'static');
  if (fs.existsSync(distStaticPath)) {
    console.log('  ✓ dist/dev/mp-weixin/static 目录存在');
    
    const dirs = ['icons', 'images', 'tabbar'];
    dirs.forEach(dir => {
      const dirPath = path.join(distStaticPath, dir);
      if (fs.existsSync(dirPath)) {
        const files = fs.readdirSync(dirPath);
        console.log(`    ✓ static/${dir} (${files.length} 个文件)`);
      } else {
        console.log(`    ✗ static/${dir} 不存在`);
      }
    });
  } else {
    console.log('  ✗ dist/dev/mp-weixin/static 目录不存在');
    console.log('  提示: 请运行 npm run build:mp-weixin 进行构建');
  }
} else {
  console.log('  ⚠ 打包输出目录不存在');
  console.log('  提示: 请运行 npm run build:mp-weixin 进行构建');
}

console.log('\n=== 验证完成 ===');
