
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
  background-color: #fef8f0;
  color: #4a4a4a;
}

.app-container {
  min-height: 100vh;
}

.page-container {
  padding: 20rpx;
}

/* 渐变背景 */
.gradient-bg {
  background: linear-gradient(135deg, #ff9a76 0%, #fad390 100%);
}

/* 卡片样式 */
.card {
  background-color: #ffffff;
  border-radius: 20rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 118, 0.12);
  padding: 24rpx;
  margin-bottom: 20rpx;
  border: 1px solid rgba(255, 154, 118, 0.08);
}

/* 头像样式 */
.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 3rpx solid #fff;
  box-shadow: 0 4rpx 12rpx rgba(255, 154, 118, 0.2);
}

/* 徽章样式 */
.badge {
  padding: 6rpx 16rpx;
  border-radius: 24rpx;
  font-size: 24rpx;
  font-weight: 500;
}

/* 按钮样式 */
.btn {
  padding: 20rpx 40rpx;
  border-radius: 28rpx;
  font-weight: 500;
  text-align: center;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #ff9a76 0%, #ff7979 100%);
  color: #fff;
  box-shadow: 0 8rpx 16rpx rgba(255, 154, 118, 0.3);
}

.btn-secondary {
  background-color: #fff5ed;
  color: #ff9a76;
  border: 2rpx solid #ff9a76;
}
</style>