const { exec } = require('child_process');
const path = require('path');

// 简单的构建脚本
console.log('开始构建微信小程序...');

// 使用uni-cli构建
exec('npx uni build --platform mp-weixin', { cwd: process.cwd() }, (error, stdout, stderr) => {
  if (error) {
    console.error(`构建失败: ${error}`);
    console.error(`stderr: ${stderr}`);
    return;
  }
  
  console.log(`stdout: ${stdout}`);
  console.log('构建完成!');
  
  // 检查输出目录
  const distPath = path.join(__dirname, 'dist', 'dev', 'mp-weixin');
  console.log(`请在微信开发者工具中打开目录: ${distPath}`);
});