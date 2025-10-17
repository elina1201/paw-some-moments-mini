/**
 * 最终构建脚本 - 微信小程序
 */
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('开始最终构建流程...');

// 步骤1: 检查必要的目录
console.log('步骤1: 检查必要目录...');
const requiredDirs = ['dist', 'static/tabbar'];
requiredDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`  创建目录: ${dir}`);
  } else {
    console.log(`  目录已存在: ${dir}`);
  }
});

// 步骤2: 生成tabbar图标
console.log('步骤2: 生成tabbar图标...');
exec('node create-tabbar-icons.js', (error, stdout, stderr) => {
  if (error) {
    console.error(`  生成图标出错: ${error}`);
  } else {
    console.log('  tabbar图标生成完成');
  }
  
  // 步骤3: 执行构建
  console.log('步骤3: 执行构建...');
  const buildProcess = exec('npm run build:mp-weixin', { maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {
    if (error) {
      console.error(`  构建失败: ${error}`);
      console.error(`  stderr: ${stderr}`);
      return;
    }
    
    console.log('  构建成功完成!');
    
    // 步骤4: 验证输出
    console.log('步骤4: 验证输出...');
    const distPath = path.join(__dirname, 'dist', 'dev', 'mp-weixin');
    if (fs.existsSync(distPath)) {
      console.log(`  构建产物位置: ${distPath}`);
      
      // 检查关键文件
      const checkFiles = ['app.js', 'app.json', 'pages'];
      checkFiles.forEach(file => {
        const filePath = path.join(distPath, file);
        if (fs.existsSync(filePath)) {
          console.log(`  ✓ ${file} 存在`);
        } else {
          console.log(`  ✗ ${file} 不存在`);
        }
      });
      
      // 检查 static 目录
      const staticPath = path.join(distPath, 'static');
      if (fs.existsSync(staticPath)) {
        console.log(`  ✓ static 目录存在`);
        const staticDirs = ['icons', 'images', 'tabbar'];
        staticDirs.forEach(dir => {
          const dirPath = path.join(staticPath, dir);
          if (fs.existsSync(dirPath)) {
            const files = fs.readdirSync(dirPath);
            console.log(`    ✓ static/${dir} (${files.length} 个文件)`);
          }
        });
      } else {
        console.log(`  ✗ static 目录不存在`);
      }
      
      console.log('\n构建完成! 请在微信开发者工具中打开上述目录。');
    } else {
      console.error('  ✗ 未找到构建产物，请检查构建过程');
    }
  });
  
  // 实时输出构建过程
  buildProcess.stdout.on('data', (data) => {
    process.stdout.write(data);
  });
  
  buildProcess.stderr.on('data', (data) => {
    process.stderr.write(data);
  });
});