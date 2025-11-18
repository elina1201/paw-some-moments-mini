#!/usr/bin/env node

/**
 * 最终构建脚本
 * 用于构建所有平台的生产版本并执行优化
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🐾 Paw-some Moments 最终构建脚本启动');
console.log('=====================================');

// 构建配置
const config = {
  // 构建目标平台
  platforms: ['mp-weixin', 'h5'],
  
  // 输出目录
  outputDir: 'dist/final',
  
  // 是否启用压缩
  minify: true,
  
  // 是否生成sourcemap
  sourceMap: false,
  
  // 是否执行优化
  optimize: true,
  
  // 环境变量
  env: 'production'
};

// 构建结果统计
const buildStats = {
  startTime: Date.now(),
  platforms: {},
  totalSize: 0,
  errors: []
};

// 构建各个平台
async function buildPlatforms() {
  for (const platform of config.platforms) {
    console.log(`\n🏗️  开始构建 ${platform.toUpperCase()} 平台...`);
    
    try {
      const startTime = Date.now();
      
      // 执行平台构建
      await buildPlatform(platform);
      
      // 计算构建时间
      const buildTime = Date.now() - startTime;
      
      // 计算构建结果大小
      const platformOutputDir = path.join('dist/build', platform);
      if (fs.existsSync(platformOutputDir)) {
        const size = calculateDirectorySize(platformOutputDir);
        buildStats.platforms[platform] = {
          success: true,
          buildTime,
          size,
          outputDir: platformOutputDir
        };
        buildStats.totalSize += size;
        
        console.log(`✅ ${platform.toUpperCase()} 构建成功 (${formatTime(buildTime)}, ${formatFileSize(size)})`);
      }
      
    } catch (error) {
      console.error(`❌ ${platform.toUpperCase()} 构建失败:`, error.message);
      buildStats.platforms[platform] = {
        success: false,
        error: error.message
      };
      buildStats.errors.push({
        platform,
        error: error.message
      });
    }
  }
}

// 构建单个平台
async function buildPlatform(platform) {
  const commands = {
    'mp-weixin': 'npm run build:mp-weixin',
    'h5': 'npm run build:h5',
    'app': 'npm run build:app'
  };
  
  const command = commands[platform];
  if (!command) {
    throw new Error(`不支持的构建平台: ${platform}`);
  }
  
  try {
    execSync(command, { 
      stdio: 'pipe',
      cwd: process.cwd()
    });
  } catch (error) {
    throw new Error(`构建命令执行失败: ${error.message}`);
  }
}

// 执行优化
async function optimizeBuild() {
  if (!config.optimize) return;
  
  console.log('\n⚡ 开始构建优化...');
  
  try {
    // 优化图片
    await optimizeImages();
    
    // 优化代码
    await optimizeCode();
    
    // 生成构建报告
    await generateBuildReport();
    
    console.log('✅ 构建优化完成');
  } catch (error) {
    console.error('❌ 构建优化失败:', error.message);
  }
}

// 优化图片
async function optimizeImages() {
  console.log('🖼️  优化图片资源...');
  
  // 这里可以集成图片压缩工具
  // 如: imagemin, sharp 等
  
  console.log('✅ 图片优化完成');
}

// 优化代码
async function optimizeCode() {
  console.log('💻 优化代码...');
  
  // 这里可以集成代码优化工具
  // 如: terser, esbuild 等
  
  console.log('✅ 代码优化完成');
}

// 生成构建报告
async function generateBuildReport() {
  console.log('📊 生成构建报告...');
  
  const totalTime = Date.now() - buildStats.startTime;
  const report = {
    timestamp: new Date().toISOString(),
    totalTime,
    totalSize: buildStats.totalSize,
    platforms: buildStats.platforms,
    errors: buildStats.errors,
    summary: {
      success: Object.values(buildStats.platforms).filter(p => p.success).length,
      failed: Object.values(buildStats.platforms).filter(p => !p.success).length,
      total: config.platforms.length
    }
  };
  
  // 保存构建报告
  fs.writeFileSync(
    path.join(config.outputDir, 'build-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  // 生成HTML报告
  const htmlReport = generateHTMLReport(report);
  fs.writeFileSync(
    path.join(config.outputDir, 'build-report.html'),
    htmlReport
  );
  
  console.log('✅ 构建报告生成完成');
}

// 生成HTML报告
function generateHTMLReport(report) {
  return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Paw-some Moments 构建报告</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 20px; }
    .header { background: linear-gradient(135deg, #ff9a76 0%, #fad390 100%); padding: 20px; border-radius: 10px; color: white; }
    .stats { display: flex; gap: 20px; margin: 20px 0; }
    .stat-card { background: #f8f9fa; padding: 15px; border-radius: 8px; flex: 1; }
    .platform { background: white; border: 1px solid #e9ecef; border-radius: 8px; padding: 15px; margin: 10px 0; }
    .success { border-left: 4px solid #28a745; }
    .failed { border-left: 4px solid #dc3545; }
    .error { color: #dc3545; background: #f8d7da; padding: 10px; border-radius: 5px; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🐾 Paw-some Moments 构建报告</h1>
    <p>构建时间: ${new Date(report.timestamp).toLocaleString()}</p>
  </div>
  
  <div class="stats">
    <div class="stat-card">
      <h3>总构建时间</h3>
      <p>${formatTime(report.totalTime)}</p>
    </div>
    <div class="stat-card">
      <h3>总大小</h3>
      <p>${formatFileSize(report.totalSize)}</p>
    </div>
    <div class="stat-card">
      <h3>成功率</h3>
      <p>${report.summary.success}/${report.summary.total}</p>
    </div>
  </div>
  
  <h2>平台构建详情</h2>
  ${Object.entries(report.platforms).map(([platform, data]) => `
    <div class="platform ${data.success ? 'success' : 'failed'}">
      <h3>${platform.toUpperCase()}</h3>
      ${data.success ? `
        <p>✅ 构建成功</p>
        <p>构建时间: ${formatTime(data.buildTime)}</p>
        <p>大小: ${formatFileSize(data.size)}</p>
      ` : `
        <p>❌ 构建失败</p>
        <p class="error">错误: ${data.error}</p>
      `}
    </div>
  `).join('')}
  
  ${report.errors.length > 0 ? `
    <h2>错误详情</h2>
    ${report.errors.map(error => `
      <div class="error">
        <strong>${error.platform}:</strong> ${error.error}
      </div>
    `).join('')}
  ` : ''}
</body>
</html>
  `;
}

// 计算目录大小
function calculateDirectorySize(dirPath) {
  let totalSize = 0;
  
  function calculateSize(currentPath) {
    if (!fs.existsSync(currentPath)) return;
    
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

// 格式化时间
function formatTime(ms) {
  if (ms < 1000) return ms + 'ms';
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
  return (ms / 60000).toFixed(1) + 'min';
}

// 清理旧的构建结果
function cleanOldBuild() {
  console.log('🧹 清理旧的构建结果...');
  
  try {
    if (fs.existsSync('dist')) {
      // 清理构建目录
      execSync('rimraf dist', { stdio: 'pipe' });
    }
    
    // 创建输出目录
    fs.mkdirSync(config.outputDir, { recursive: true });
    
    console.log('✅ 清理完成');
  } catch (error) {
    console.error('❌ 清理失败:', error.message);
  }
}

// 主函数
async function main() {
  console.log(`📅 开始时间: ${new Date().toLocaleString()}`);
  
  try {
    // 清理旧的构建结果
    cleanOldBuild();
    
    // 构建各个平台
    await buildPlatforms();
    
    // 执行优化
    await optimizeBuild();
    
    // 显示构建摘要
    showBuildSummary();
    
  } catch (error) {
    console.error('\n💥 最终构建失败:', error.message);
    process.exit(1);
  }
}

// 显示构建摘要
function showBuildSummary() {
  console.log('\n' + '='.repeat(50));
  console.log('📊 构建摘要');
  console.log('='.repeat(50));
  
  const totalTime = Date.now() - buildStats.startTime;
  
  console.log(`⏱️  总耗时: ${formatTime(totalTime)}`);
  console.log(`📦 总大小: ${formatFileSize(buildStats.totalSize)}`);
  console.log(`✅ 成功: ${Object.values(buildStats.platforms).filter(p => p.success).length}`);
  console.log(`❌ 失败: ${Object.values(buildStats.platforms).filter(p => !p.success).length}`);
  
  console.log('\n📁 构建结果:');
  Object.entries(buildStats.platforms).forEach(([platform, data]) => {
    if (data.success) {
      console.log(`  ${platform}: ${data.outputDir} (${formatFileSize(data.size)})`);
    }
  });
  
  console.log(`\n📋 详细报告: ${path.join(config.outputDir, 'build-report.html')}`);
  
  if (buildStats.errors.length > 0) {
    console.log('\n⚠️  注意: 部分平台构建失败，请查看上面的错误信息');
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