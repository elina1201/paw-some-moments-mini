/**
 * 系统信息工具函数
 */

let systemInfo: UniApp.GetSystemInfoResult | null = null;
let statusBarHeight = 0;
let navigationBarHeight = 44; // 默认导航栏高度（不含状态栏）

/**
 * 获取系统信息
 */
export const getSystemInfo = (): UniApp.GetSystemInfoResult => {
  if (!systemInfo) {
    systemInfo = uni.getSystemInfoSync();
    statusBarHeight = systemInfo.statusBarHeight || 0;
    
    // 根据平台设置导航栏高度
    if (systemInfo.platform === 'ios') {
      navigationBarHeight = 44;
    } else {
      navigationBarHeight = 48;
    }
  }
  return systemInfo;
};

/**
 * 获取状态栏高度（px）
 */
export const getStatusBarHeight = (): number => {
  if (!systemInfo) {
    getSystemInfo();
  }
  return statusBarHeight;
};

/**
 * 获取导航栏高度（不含状态栏，px）
 */
export const getNavigationBarHeight = (): number => {
  if (!systemInfo) {
    getSystemInfo();
  }
  return navigationBarHeight;
};

/**
 * 获取自定义导航栏总高度（状态栏 + 导航栏，px）
 */
export const getCustomNavHeight = (): number => {
  return getStatusBarHeight() + getNavigationBarHeight();
};

/**
 * 将 px 转换为 rpx
 */
export const pxToRpx = (px: number): number => {
  if (!systemInfo) {
    getSystemInfo();
  }
  const screenWidth = systemInfo?.screenWidth || 375;
  return (px * 750) / screenWidth;
};

/**
 * 将 rpx 转换为 px
 */
export const rpxToPx = (rpx: number): number => {
  if (!systemInfo) {
    getSystemInfo();
  }
  const screenWidth = systemInfo?.screenWidth || 375;
  return (rpx * screenWidth) / 750;
};
