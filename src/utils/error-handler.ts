/**
 * 错误处理工具
 * 
 * 提供统一的错误处理和日志记录功能
 */

import { ERROR_CODES as CONSTANTS_ERROR_CODES } from '@/constants';

// 重新导出 ERROR_CODES
export { ERROR_CODES } from '@/constants';

/**
 * 应用错误类
 */
export class AppError extends Error {
  public code: string;
  public details?: any;
  
  constructor(code: string, message: string, details?: any) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
  }
}

/**
 * 错误信息映射
 */
const ERROR_MESSAGES: Record<string, string> = {
  // 数据相关错误
  [CONSTANTS_ERROR_CODES.DATA_NOT_FOUND]: '数据不存在',
  [CONSTANTS_ERROR_CODES.DATA_INVALID]: '数据格式不正确',
  [CONSTANTS_ERROR_CODES.DATA_SAVE_FAILED]: '保存数据失败',
  [CONSTANTS_ERROR_CODES.DATA_LOAD_FAILED]: '读取数据失败',
  [CONSTANTS_ERROR_CODES.DATA_DELETE_FAILED]: '删除数据失败',
  [CONSTANTS_ERROR_CODES.DATA_CORRUPTED]: '数据已损坏',
  
  // 验证相关错误
  [CONSTANTS_ERROR_CODES.VALIDATION_ERROR]: '数据验证失败',
  [CONSTANTS_ERROR_CODES.REQUIRED_FIELD_MISSING]: '必填字段缺失',
  [CONSTANTS_ERROR_CODES.INVALID_FORMAT]: '格式不正确',
  [CONSTANTS_ERROR_CODES.VALUE_OUT_OF_RANGE]: '数值超出范围',
  
  // 网络相关错误
  [CONSTANTS_ERROR_CODES.NETWORK_ERROR]: '网络连接失败',
  [CONSTANTS_ERROR_CODES.TIMEOUT]: '请求超时',
  [CONSTANTS_ERROR_CODES.REQUEST_FAILED]: '请求失败',
  
  // 权限相关错误
  [CONSTANTS_ERROR_CODES.PERMISSION_DENIED]: '权限不足',
  [CONSTANTS_ERROR_CODES.UNAUTHORIZED]: '未授权',
  
  // 业务相关错误
  [CONSTANTS_ERROR_CODES.OPERATION_FAILED]: '操作失败',
  [CONSTANTS_ERROR_CODES.DUPLICATE_ENTRY]: '数据已存在',
  [CONSTANTS_ERROR_CODES.RESOURCE_NOT_FOUND]: '资源不存在',
  
  // 文件相关错误
  [CONSTANTS_ERROR_CODES.FILE_TOO_LARGE]: '文件太大',
  [CONSTANTS_ERROR_CODES.FILE_TYPE_NOT_SUPPORTED]: '文件类型不支持',
  [CONSTANTS_ERROR_CODES.FILE_UPLOAD_FAILED]: '文件上传失败',
  
  // 系统相关错误
  [CONSTANTS_ERROR_CODES.UNKNOWN_ERROR]: '未知错误',
  [CONSTANTS_ERROR_CODES.SYSTEM_ERROR]: '系统错误'
};

/**
 * 错误处理配置
 */
interface ErrorHandlerConfig {
  /** 是否显示错误提示 */
  showToast?: boolean;
  
  /** 是否记录日志 */
  logError?: boolean;
  
  /** 是否上报错误 */
  reportError?: boolean;
  
  /** 自定义错误消息 */
  customMessage?: string;
  
  /** Toast 持续时间 */
  duration?: number;
}

/**
 * 默认配置
 */
const DEFAULT_CONFIG: ErrorHandlerConfig = {
  showToast: true,
  logError: true,
  reportError: false,
  duration: 2000
};

/**
 * 错误处理器类
 */
export class ErrorHandler {
  /**
   * 处理错误
   * 
   * @param error 错误对象
   * @param config 配置选项
   */
  static handle(error: any, config: ErrorHandlerConfig = {}): void {
    const finalConfig = { ...DEFAULT_CONFIG, ...config };
    
    // 记录日志
    if (finalConfig.logError) {
      this.logError(error);
    }
    
    // 显示错误提示
    if (finalConfig.showToast) {
      const message = this.getErrorMessage(error, finalConfig.customMessage);
      this.showToast(message, finalConfig.duration);
    }
    
    // 上报错误
    if (finalConfig.reportError) {
      this.reportError(error);
    }
  }

  /**
   * 获取错误消息
   * 
   * @param error 错误对象
   * @param customMessage 自定义消息
   * @returns 错误消息
   */
  private static getErrorMessage(error: any, customMessage?: string): string {
    // 优先使用自定义消息
    if (customMessage) {
      return customMessage;
    }
    
    // AppError
    if (error instanceof AppError) {
      return error.message;
    }
    
    // 标准 Error
    if (error instanceof Error) {
      return error.message;
    }
    
    // uni-app 错误
    if (error && error.errMsg) {
      return this.parseUniError(error.errMsg);
    }
    
    // 字符串错误
    if (typeof error === 'string') {
      return error;
    }
    
    // 未知错误
    return '操作失败，请重试';
  }

  /**
   * 解析 uni-app 错误消息
   * 
   * @param errMsg 错误消息
   * @returns 友好的错误消息
   */
  private static parseUniError(errMsg: string): string {
    // 网络错误
    if (errMsg.includes('request:fail')) {
      return '网络连接失败，请检查网络设置';
    }
    
    if (errMsg.includes('timeout')) {
      return '请求超时，请重试';
    }
    
    // 文件错误
    if (errMsg.includes('file')) {
      if (errMsg.includes('not found')) {
        return '文件不存在';
      }
      if (errMsg.includes('too large')) {
        return '文件太大';
      }
    }
    
    // 权限错误
    if (errMsg.includes('permission')) {
      return '权限不足，请授权后重试';
    }
    
    // 存储错误
    if (errMsg.includes('storage')) {
      return '存储空间不足';
    }
    
    // 返回原始消息
    return errMsg;
  }

  /**
   * 显示错误提示
   * 
   * @param message 错误消息
   * @param duration 持续时间
   */
  private static showToast(message: string, duration: number = 2000): void {
    uni.showToast({
      title: message,
      icon: 'none',
      duration
    });
  }

  /**
   * 记录错误日志
   * 
   * @param error 错误对象
   */
  private static logError(error: any): void {
    const timestamp = new Date().toISOString();
    const errorInfo = {
      timestamp,
      type: error?.name || 'Error',
      message: error?.message || String(error),
      code: error?.code,
      details: error?.details,
      stack: error?.stack
    };
    
    console.error('[ErrorHandler]', errorInfo);
    
    // 在开发环境下输出更详细的信息
    if (process.env.NODE_ENV === 'development') {
      console.error('[ErrorHandler] Full Error:', error);
    }
  }

  /**
   * 上报错误（可接入错误监控服务）
   * 
   * @param error 错误对象
   */
  private static reportError(error: any): void {
    // 这里可以接入第三方错误监控服务
    // 例如：Sentry, Bugsnag 等
    
    const errorReport = {
      timestamp: new Date().toISOString(),
      type: error?.name || 'Error',
      message: error?.message || String(error),
      code: error?.code,
      details: error?.details,
      stack: error?.stack,
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    console.log('[ErrorHandler] Report Error:', errorReport);
    
    // TODO: 发送到错误监控服务
    // reportToMonitoringService(errorReport);
  }

  /**
   * 创建错误
   * 
   * @param code 错误代码
   * @param message 错误消息（可选，使用默认消息）
   * @param details 错误详情
   * @returns AppError 实例
   */
  static createError(code: string, message?: string, details?: any): AppError {
    const errorMessage = message || ERROR_MESSAGES[code] || '操作失败';
    return new AppError(code, errorMessage, details);
  }

  /**
   * 包装异步函数，自动处理错误
   * 
   * @param fn 异步函数
   * @param config 错误处理配置
   * @returns 包装后的函数
   */
  static wrap<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    config?: ErrorHandlerConfig
  ): T {
    return (async (...args: any[]) => {
      try {
        return await fn(...args);
      } catch (error) {
        this.handle(error, config);
        throw error;
      }
    }) as T;
  }

  /**
   * 安全执行函数（捕获错误但不抛出）
   * 
   * @param fn 要执行的函数
   * @param config 错误处理配置
   * @returns 执行结果或 undefined
   */
  static async safeExecute<T>(
    fn: () => Promise<T>,
    config?: ErrorHandlerConfig
  ): Promise<T | undefined> {
    try {
      return await fn();
    } catch (error) {
      this.handle(error, config);
      return undefined;
    }
  }

  /**
   * 重试执行函数
   * 
   * @param fn 要执行的函数
   * @param maxRetries 最大重试次数
   * @param delay 重试延迟（毫秒）
   * @param config 错误处理配置
   * @returns 执行结果
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000,
    config?: ErrorHandlerConfig
  ): Promise<T> {
    let lastError: any;
    
    for (let i = 0; i <= maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (i < maxRetries) {
          console.log(`[ErrorHandler] 重试 ${i + 1}/${maxRetries}...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    // 所有重试都失败
    this.handle(lastError, config);
    throw lastError;
  }
}

/**
 * 全局错误处理器设置
 */
export function setupErrorHandler(): void {
  // 捕获未处理的 Promise 错误
  if (typeof window !== 'undefined') {
    window.addEventListener('unhandledrejection', (event) => {
      console.error('[ErrorHandler] Unhandled Promise Rejection:', event.reason);
      ErrorHandler.handle(event.reason, {
        customMessage: '发生了一个未处理的错误'
      });
      event.preventDefault();
    });

    // 捕获全局错误
    window.addEventListener('error', (event) => {
      console.error('[ErrorHandler] Global Error:', event.error);
      ErrorHandler.handle(event.error, {
        customMessage: '应用发生错误'
      });
      event.preventDefault();
    });
  }

  console.log('[ErrorHandler] 全局错误处理器已设置');
}

/**
 * 便捷函数：处理错误
 */
export function handleError(error: any, config?: ErrorHandlerConfig): void {
  ErrorHandler.handle(error, config);
}

/**
 * 便捷函数：创建错误
 */
export function createError(code: string, message?: string, details?: any): AppError {
  return ErrorHandler.createError(code, message, details);
}

/**
 * 便捷函数：安全执行
 */
export async function safeExecute<T>(
  fn: () => Promise<T>,
  config?: ErrorHandlerConfig
): Promise<T | undefined> {
  return ErrorHandler.safeExecute(fn, config);
}

/**
 * 便捷函数：重试执行
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxRetries?: number,
  delay?: number,
  config?: ErrorHandlerConfig
): Promise<T> {
  return ErrorHandler.retry(fn, maxRetries, delay, config);
}

/**
 * 导出错误处理器
 */
export default ErrorHandler;
