/**
 * API 服务
 * 
 * 提供与后端 API 的交互接口，封装 uni.request 和 uni.uploadFile
 */

import type { ApiResponse } from '@/types';

// API 配置
const API_CONFIG = {
  // 从环境变量读取 API 基础 URL
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  
  // 请求超时时间（毫秒）
  timeout: 30000,
  
  // 默认请求头
  headers: {
    'Content-Type': 'application/json',
  }
};

// 获取存储的 token
function getAuthToken(): string | null {
  try {
    return uni.getStorageSync('auth_token');
  } catch {
    return null;
  }
}

// 设置 token
function setAuthToken(token: string): void {
  try {
    uni.setStorageSync('auth_token', token);
  } catch (error) {
    console.error('存储 token 失败:', error);
  }
}

// 移除 token
function removeAuthToken(): void {
  try {
    uni.removeStorageSync('auth_token');
  } catch (error) {
    console.error('移除 token 失败:', error);
  }
}

// 请求拦截器
function createRequestInterceptor() {
  const token = getAuthToken();
  return {
    ...API_CONFIG.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

// 响应拦截器
function handleResponse<T>(response: any): ApiResponse<T> {
  const { statusCode, data } = response;
  
  if (statusCode >= 200 && statusCode < 300) {
    return data as ApiResponse<T>;
  } else if (statusCode === 401) {
    // Token 过期或无效，清除 token
    removeAuthToken();
    uni.showToast({
      title: '登录已过期，请重新登录',
      icon: 'none'
    });
    throw new Error('Unauthorized');
  } else if (statusCode >= 400) {
    const errorMessage = data?.error || data?.message || `请求失败 (${statusCode})`;
    throw new Error(errorMessage);
  } else {
    throw new Error('网络请求失败');
  }
}

// 通用请求方法
async function request<T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data?: any,
  options: any = {}
): Promise<ApiResponse<T>> {
  const fullUrl = url.startsWith('http') ? url : `${API_CONFIG.baseURL}${url}`;
  
  return new Promise((resolve, reject) => {
    uni.request({
      url: fullUrl,
      method,
      data,
      header: createRequestInterceptor(),
      timeout: API_CONFIG.timeout,
      ...options,
      success: (response) => {
        try {
          const result = handleResponse<T>(response);
          resolve(result);
        } catch (error) {
          reject(error);
        }
      },
      fail: (error) => {
        console.error('网络请求失败:', error);
        uni.showToast({
          title: '网络连接失败',
          icon: 'none'
        });
        reject(error);
      }
    });
  });
}

// 文件上传
async function uploadFile(
  url: string,
  filePath: string,
  formData: any = {},
  name = 'file'
): Promise<ApiResponse<any>> {
  const fullUrl = url.startsWith('http') ? url : `${API_CONFIG.baseURL}${url}`;
  
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: fullUrl,
      filePath,
      name,
      formData,
      header: createRequestInterceptor(),
      timeout: API_CONFIG.timeout,
      success: (response) => {
        try {
          const data = JSON.parse(response.data);
          const result = handleResponse<any>({ ...response, data });
          resolve(result);
        } catch (error) {
          reject(error);
        }
      },
      fail: (error) => {
        console.error('文件上传失败:', error);
        uni.showToast({
          title: '文件上传失败',
          icon: 'none'
        });
        reject(error);
      }
    });
  });
}

// 认证相关 API
export const AuthApi = {
  // 用户注册
  async register(data: { email: string; password: string; name?: string }) {
    const response = await request<any>('POST', '/auth/register', data);
    if (response.success && response.data?.token) {
      setAuthToken(response.data.token);
    }
    return response;
  },

  // 用户登录
  async login(data: { email: string; password: string }) {
    const response = await request<any>('POST', '/auth/login', data);
    if (response.success && response.data?.token) {
      setAuthToken(response.data.token);
    }
    return response;
  },

  // 获取当前用户信息
  async me() {
    return await request<any>('GET', '/auth/me');
  },

  // 退出登录
  logout() {
    removeAuthToken();
  }
};

// 宠物相关 API
export const PetApi = {
  // 获取宠物列表
  async list() {
    return await request<any>('GET', '/pets');
  },

  // 获取单个宠物详情
  async get(id: string) {
    return await request<any>('GET', `/pets/${id}`);
  },

  // 创建宠物
  async create(data: any) {
    return await request<any>('POST', '/pets', data);
  },

  // 更新宠物
  async update(id: string, data: any) {
    return await request<any>('PUT', `/pets/${id}`, data);
  },

  // 删除宠物
  async remove(id: string) {
    return await request<any>('DELETE', `/pets/${id}`);
  }
};

// 活动记录相关 API
export const RecordApi = {
  // 获取记录列表
  async list(params?: { petId?: string; type?: string }) {
    const query = new URLSearchParams();
    if (params?.petId) query.append('petId', params.petId);
    if (params?.type) query.append('type', params.type);
    
    const url = `/records${query.toString() ? '?' + query.toString() : ''}`;
    return await request<any>('GET', url);
  },

  // 获取单个记录
  async get(id: string) {
    return await request<any>('GET', `/records/${id}`);
  },

  // 创建记录
  async create(data: any) {
    return await request<any>('POST', '/records', data);
  },

  // 更新记录
  async update(id: string, data: any) {
    return await request<any>('PUT', `/records/${id}`, data);
  },

  // 删除记录
  async remove(id: string) {
    return await request<any>('DELETE', `/records/${id}`);
  }
};

// 健康档案相关 API
export const HealthApi = {
  // 疫苗相关
  vaccines: {
    // 获取疫苗列表
    async list(petId?: string) {
      const query = petId ? `?petId=${petId}` : '';
      return await request<any>('GET', `/health/vaccines${query}`);
    },

    // 创建疫苗记录
    async create(data: any) {
      return await request<any>('POST', '/health/vaccines', data);
    }
  },

  // 体重相关
  weights: {
    // 获取体重记录列表
    async list(petId?: string) {
      const query = petId ? `?petId=${petId}` : '';
      return await request<any>('GET', `/health/weights${query}`);
    },

    // 创建体重记录
    async create(data: any) {
      return await request<any>('POST', '/health/weights', data);
    }
  },

  // 医疗记录相关
  medicals: {
    // 获取医疗记录列表
    async list(petId?: string) {
      const query = petId ? `?petId=${petId}` : '';
      return await request<any>('GET', `/health/medicals${query}`);
    },

    // 创建医疗记录
    async create(data: any) {
      return await request<any>('POST', '/health/medicals', data);
    }
  }
};

// 相册相关 API
export const AlbumApi = {
  // 照片相关
  photos: {
    // 获取照片列表
    async list(petId?: string) {
      const query = petId ? `?petId=${petId}` : '';
      return await request<any>('GET', `/album/photos${query}`);
    },

    // 创建照片记录
    async create(data: any) {
      return await request<any>('POST', '/album/photos', data);
    },

    // 上传照片文件
    async upload(filePath: string, petId: string) {
      return await uploadFile('/album/photos/upload', filePath, { petId });
    },

    // 更新照片信息
    async update(id: string, data: any) {
      return await request<any>('PUT', `/album/photos/${id}`, data);
    },

    // 删除照片
    async remove(id: string) {
      return await request<any>('DELETE', `/album/photos/${id}`);
    }
  }
};

// API 工具函数
export const ApiUtils = {
  // 获取完整的图片URL
  getImageUrl(url: string): string {
    if (url.startsWith('http')) {
      return url;
    }
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
    return `${baseUrl}${url}`;
  },

  // 检查是否已登录
  isAuthenticated(): boolean {
    return !!getAuthToken();
  },

  // 获取 token
  getToken(): string | null {
    return getAuthToken();
  },

  // 设置 token
  setToken(token: string): void {
    setAuthToken(token);
  },

  // 清除认证信息
  clearAuth(): void {
    removeAuthToken();
  }
};

export default {
  AuthApi,
  PetApi,
  RecordApi,
  HealthApi,
  AlbumApi,
  ApiUtils
};