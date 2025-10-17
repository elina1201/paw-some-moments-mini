
<script>
export default {
  onLaunch() {
    console.log('App Launch');
    // 检查是否在微信小程序环境
    // #ifdef MP-WEIXIN
    console.log('Running in WeChat Mini Program');
    // #endif
  },
  onShow() {
    console.log('App Show');
  },
  onHide() {
    console.log('App Hide');
  }
};
</script>

<style>
/* 引入TailwindCSS */
@import '../static/tailwind.css';

/* 全局样式 */
page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f8f8f8;
  color: #333;
}

.app-container {
  min-height: 100vh;
}

.page-container {
  padding: 20rpx;
}

/* 渐变背景 */
.gradient-bg {
  background: linear-gradient(135deg, #3C7EFF 0%, #6AA4FF 100%);
}

/* 卡片样式 */
.card {
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  padding: 20rpx;
  margin-bottom: 20rpx;
}

/* 头像样式 */
.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  overflow: hidden;
}

/* 徽章样式 */
.badge {
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  font-weight: 500;
}

/* 按钮样式 */
.btn {
  padding: 16rpx 32rpx;
  border-radius: 8rpx;
  font-weight: 500;
  text-align: center;
}

.btn-primary {
  background-color: #3C7EFF;
  color: #fff;
}

.btn-secondary {
  background-color: #f3f4f6;
  color: #333;
}
</style>