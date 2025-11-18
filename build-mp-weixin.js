#!/usr/bin/env node

/**
 * 微信小程序构建脚本
 * 用于构建微信小程序生产版本
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🐾 开始构建微信小程序...');

// 构建配置
const config = {
  // 输出目录
  outputDir: 'dist/build/mp-weixin',
  
  // 源码目录
  sourceDir: 'src',
  
  // 是否启用压缩
  minify: true,
  
  // 是否生成sourcemap
  sourceMap: false,
  
  // 环境变量
  env: 'production'
};

// 构建步骤
const buildSteps = [
  {
    name: '清理构建目录',
    command: `rimraf ${config.outputDir}`,
    optional: true
  },
  {
    name: '执行uni-app构建',
    command: `uni build -p mp-weixin --out-dir ${config.outputDir}`,
    optional: false
  },
  {
    name: '优化构建结果',
    command: 'node scripts/optimize-mp-weixin.js',
    optional: true
  }
];

// 执行构建步骤
async function runBuildSteps() {
  for (let i = 0; i < buildSteps.length; i++) {
    const step = buildSteps[i];
    console.log(`📋 [${i + 1}/${buildSteps.length}] ${step.name}...`);
    
    try {
      if (step.command) {
        execSync(step.command, { 
          stdio: 'inherit',
          cwd: process.cwd()
        });
      }
      console.log(`✅ ${step.name} 完成`);
    } catch (error) {
      console.error(`❌ ${step.name} 失败:`, error.message);
      
      if (!step.optional) {
        console.error('构建失败，退出进程');
        process.exit(1);
      } else {
        console.warn('⚠️  可选步骤失败，继续构建');
      }
    }
  }
}

// 构建前检查
function preBuildCheck() {
  console.log('🔍 执行构建前检查...');
  
  // 检查必要的配置文件
  const requiredFiles = [
    'src/manifest.json',
    'src/pages.json',
    'package.json'
  ];
  
  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      console.error(`❌ 缺失必要文件: ${file}`);
      process.exit(1);
    }
  }
  
  // 检查manifest.json中的微信小程序配置
  try {
    const manifest = JSON.parse(fs.readFileSync('src/manifest.json', 'utf8'));
    if (!manifest['mp-weixin'] || !manifest['mp-weixin'].appid) {
      console.warn('⚠️  未配置微信小程序AppID，请在manifest.json中配置');
    }
  } catch (error) {
    console.error('❌ manifest.json解析失败:', error.message);
    process.exit(1);
  }
  
  console.log('✅ 构建前检查通过');
}

// 构建后处理
function postBuildProcess() {
  console.log('🔧 执行构建后处理...');
  
  try {
    // 检查构建结果
    if (!fs.existsSync(config.outputDir)) {
      throw new Error('构建目录不存在');
    }
    
    // 计算构建结果大小
    const buildSize = calculateDirectorySize(config.outputDir);
    console.log(`📦 构建完成，总大小: ${formatFileSize(buildSize)}`);
    
    // 生成构建信息
    const buildInfo = {
      timestamp: new Date().toISOString(),
      size: buildSize,
      env: config.env,
      platform: 'mp-weixin'
    };
    
    fs.writeFileSync(
      path.join(config.outputDir, 'build-info.json'),
      JSON.stringify(buildInfo, null, 2)
    );
    
    console.log('✅ 构建后处理完成');
  } catch (error) {
    console.error('❌ 构建后处理失败:', error.message);
  }
}

// 计算目录大小
function calculateDirectorySize(dirPath) {
  let totalSize = 0;
  
  function calculateSize(currentPath) {
    const stats = fs.statSync(currentPath);
    
    if (stats.isDirectory()) {
      const files = fs.readdirSync(currentPath);
      for (const file of files) {
        calculateSize(path.join(currentPath, file));
      }
    } else {
      totalSize += stats.size;
    }
  }
  
  calculateSize(dirPath);
  return totalSize;
}

// 格式化文件大小
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 主函数
async function main() {
  console.log('🎯 微信小程序构建脚本启动');
  console.log(`📅 构建时间: ${new Date().toLocaleString()}`);
  
  try {
    // 构建前检查
    preBuildCheck();
    
    // 执行构建步骤
    await runBuildSteps();
    
    // 构建后处理
    postBuildProcess();
    
    console.log('\n🎉 微信小程序构建成功！');
    console.log(`📂 构建结果目录: ${config.outputDir}`);
    console.log('💡 下一步: 使用微信开发者工具导入并上传');
    
  } catch (error) {
    console.error('\n💥 构建失败:', error.message);
    process.exit(1);
  }
}

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('💥 未捕获的异常:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 未处理的Promise拒绝:', reason);
  process.exit(1);
});

// 运行主函数
if (require.main === module) {
  main();
}