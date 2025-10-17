/**
 * 本地存储工具类
 * 用于数据持久化
 */

// 存储键名常量
export const STORAGE_KEYS = {
  FEEDING_RECORDS: 'feeding_records',
  WALKING_RECORDS: 'walking_records',
  PHOTOS: 'photos',
  PET_INFO: 'pet_info'
};

/**
 * 保存数据到本地存储
 * @param {string} key - 存储键名
 * @param {any} data - 要保存的数据
 */
export const saveData = (key, data) => {
  try {
    uni.setStorageSync(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('保存数据失败:', error);
    return false;
  }
};

/**
 * 从本地存储读取数据
 * @param {string} key - 存储键名
 * @param {any} defaultValue - 默认值
 * @returns {any} 读取的数据或默认值
 */
export const loadData = (key, defaultValue = null) => {
  try {
    const data = uni.getStorageSync(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error('读取数据失败:', error);
    return defaultValue;
  }
};

/**
 * 删除本地存储数据
 * @param {string} key - 存储键名
 */
export const removeData = (key) => {
  try {
    uni.removeStorageSync(key);
    return true;
  } catch (error) {
    console.error('删除数据失败:', error);
    return false;
  }
};

/**
 * 清空所有本地存储
 */
export const clearAll = () => {
  try {
    uni.clearStorageSync();
    return true;
  } catch (error) {
    console.error('清空数据失败:', error);
    return false;
  }
};

/**
 * 获取存储信息
 */
export const getStorageInfo = () => {
  try {
    return uni.getStorageInfoSync();
  } catch (error) {
    console.error('获取存储信息失败:', error);
    return null;
  }
};
