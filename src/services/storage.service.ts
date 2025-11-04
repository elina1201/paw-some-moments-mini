/**
 * 存储服务
 * 
 * 提供统一的数据持久化接口，包括数据验证、备份和恢复功能
 */

import Validator from './validator';
import { ERROR_CODES, DATA_VERSION, STORAGE_KEYS } from '@/constants';
import type { ValidationResult } from '@/types';
import { AppError } from '@/utils/error-handler';

// 重新导出 AppError 供其他模块使用
export { AppError };

/**
 * 存储服务类
 */
export class StorageService {
  /**
   * 保存数据到本地存储（带验证）
   * 
   * @param key 存储键名
   * @param data 要保存的数据
   * @param validate 是否验证数据（默认 true）
   * @param validator 自定义验证函数
   * @returns 是否保存成功
   */
  static async save<T>(
    key: string,
    data: T,
    validate: boolean = true,
    validator?: (data: T) => ValidationResult
  ): Promise<boolean> {
    try {
      // 数据验证
      if (validate && validator) {
        const result = validator(data);
        if (!result.valid) {
          const errorMessage = Object.values(result.errors).join(', ');
          throw new AppError(
            ERROR_CODES.VALIDATION_ERROR,
            `数据验证失败: ${errorMessage}`,
            result.errors
          );
        }
      }

      // 序列化数据
      const jsonData = JSON.stringify(data);
      
      // 保存到本地存储
      uni.setStorageSync(key, jsonData);
      
      // 记录日志
      console.log(`[Storage] 保存数据成功: ${key}`);
      
      return true;
    } catch (error) {
      console.error(`[Storage] 保存数据失败: ${key}`, error);
      
      if (error instanceof AppError) {
        throw error;
      }
      
      throw new AppError(
        ERROR_CODES.DATA_SAVE_FAILED,
        '保存数据失败，请重试',
        error
      );
    }
  }

  /**
   * 从本地存储读取数据（带验证）
   * 
   * @param key 存储键名
   * @param defaultValue 默认值
   * @param validate 是否验证数据（默认 false）
   * @param validator 自定义验证函数
   * @returns 读取的数据或默认值
   */
  static async load<T>(
    key: string,
    defaultValue?: T,
    validate: boolean = false,
    validator?: (data: T) => ValidationResult
  ): Promise<T> {
    try {
      // 从本地存储读取
      const jsonData = uni.getStorageSync(key);
      
      // 如果没有数据，返回默认值
      if (!jsonData) {
        console.log(`[Storage] 未找到数据: ${key}，返回默认值`);
        return defaultValue as T;
      }

      // 反序列化数据
      const data = JSON.parse(jsonData) as T;
      
      // 数据验证
      if (validate && validator) {
        const result = validator(data);
        if (!result.valid) {
          console.warn(`[Storage] 数据验证失败: ${key}`, result.errors);
          // 验证失败时返回默认值
          return defaultValue as T;
        }
      }

      console.log(`[Storage] 读取数据成功: ${key}`);
      return data;
    } catch (error) {
      console.error(`[Storage] 读取数据失败: ${key}`, error);
      
      // 数据损坏时返回默认值
      if (error instanceof SyntaxError) {
        console.warn(`[Storage] 数据格式错误: ${key}，返回默认值`);
        return defaultValue as T;
      }
      
      throw new AppError(
        ERROR_CODES.DATA_LOAD_FAILED,
        '读取数据失败',
        error
      );
    }
  }

  /**
   * 删除本地存储数据
   * 
   * @param key 存储键名
   * @returns 是否删除成功
   */
  static async remove(key: string): Promise<boolean> {
    try {
      uni.removeStorageSync(key);
      console.log(`[Storage] 删除数据成功: ${key}`);
      return true;
    } catch (error) {
      console.error(`[Storage] 删除数据失败: ${key}`, error);
      throw new AppError(
        ERROR_CODES.DATA_DELETE_FAILED,
        '删除数据失败',
        error
      );
    }
  }

  /**
   * 清空所有本地存储
   * 
   * @returns 是否清空成功
   */
  static async clear(): Promise<boolean> {
    try {
      uni.clearStorageSync();
      console.log('[Storage] 清空所有数据成功');
      return true;
    } catch (error) {
      console.error('[Storage] 清空数据失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '清空数据失败',
        error
      );
    }
  }

  /**
   * 获取存储信息
   * 
   * @returns 存储信息对象
   */
  static async getInfo(): Promise<{
    keys: string[];
    currentSize: number;
    limitSize: number;
  }> {
    try {
      const info = uni.getStorageInfoSync();
      console.log('[Storage] 获取存储信息成功', info);
      return info;
    } catch (error) {
      console.error('[Storage] 获取存储信息失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '获取存储信息失败',
        error
      );
    }
  }

  /**
   * 备份所有数据
   * 
   * @returns 备份数据的 JSON 字符串
   */
  static async backup(): Promise<string> {
    try {
      const info = await this.getInfo();
      const backupData: Record<string, any> = {
        version: DATA_VERSION,
        timestamp: new Date().toISOString(),
        data: {}
      };

      // 读取所有数据
      for (const key of info.keys) {
        try {
          const value = uni.getStorageSync(key);
          if (value) {
            backupData.data[key] = value;
          }
        } catch (error) {
          console.warn(`[Storage] 备份数据失败: ${key}`, error);
        }
      }

      const backupJson = JSON.stringify(backupData);
      
      // 保存备份时间
      await this.save(STORAGE_KEYS.LAST_BACKUP_TIME, new Date().toISOString(), false);
      
      console.log('[Storage] 备份数据成功');
      return backupJson;
    } catch (error) {
      console.error('[Storage] 备份数据失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '备份数据失败',
        error
      );
    }
  }

  /**
   * 从备份恢复数据
   * 
   * @param backupJson 备份数据的 JSON 字符串
   * @param clearExisting 是否清空现有数据（默认 false）
   * @returns 是否恢复成功
   */
  static async restore(backupJson: string, clearExisting: boolean = false): Promise<boolean> {
    try {
      // 解析备份数据
      const backupData = JSON.parse(backupJson);
      
      // 验证备份数据格式
      if (!backupData.version || !backupData.data) {
        throw new AppError(
          ERROR_CODES.DATA_INVALID,
          '备份数据格式不正确'
        );
      }

      // 检查版本兼容性
      if (backupData.version !== DATA_VERSION) {
        console.warn(`[Storage] 备份数据版本不匹配: ${backupData.version} vs ${DATA_VERSION}`);
        // 这里可以添加版本迁移逻辑
      }

      // 清空现有数据（如果需要）
      if (clearExisting) {
        await this.clear();
      }

      // 恢复数据
      let successCount = 0;
      let failCount = 0;

      for (const [key, value] of Object.entries(backupData.data)) {
        try {
          uni.setStorageSync(key, value);
          successCount++;
        } catch (error) {
          console.warn(`[Storage] 恢复数据失败: ${key}`, error);
          failCount++;
        }
      }

      console.log(`[Storage] 恢复数据完成: 成功 ${successCount}, 失败 ${failCount}`);
      
      if (failCount > 0) {
        throw new AppError(
          ERROR_CODES.OPERATION_FAILED,
          `部分数据恢复失败: ${failCount} 项`
        );
      }

      return true;
    } catch (error) {
      console.error('[Storage] 恢复数据失败', error);
      
      if (error instanceof AppError) {
        throw error;
      }
      
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '恢复数据失败',
        error
      );
    }
  }

  /**
   * 检查数据完整性
   * 
   * @returns 检查结果
   */
  static async checkIntegrity(): Promise<{
    valid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];

    try {
      const info = await this.getInfo();
      
      // 检查关键数据是否存在
      const requiredKeys = [
        STORAGE_KEYS.DATA_VERSION
      ];

      for (const key of requiredKeys) {
        if (!info.keys.includes(key)) {
          errors.push(`缺少关键数据: ${key}`);
        }
      }

      // 检查数据版本
      const version = await this.load<string>(STORAGE_KEYS.DATA_VERSION);
      if (version && version !== DATA_VERSION) {
        errors.push(`数据版本不匹配: ${version} vs ${DATA_VERSION}`);
      }

      // 尝试读取和解析所有数据
      for (const key of info.keys) {
        try {
          const value = uni.getStorageSync(key);
          if (value) {
            JSON.parse(value);
          }
        } catch (error) {
          errors.push(`数据格式错误: ${key}`);
        }
      }

      const valid = errors.length === 0;
      
      if (valid) {
        console.log('[Storage] 数据完整性检查通过');
      } else {
        console.warn('[Storage] 数据完整性检查失败', errors);
      }

      return { valid, errors };
    } catch (error) {
      console.error('[Storage] 数据完整性检查失败', error);
      return {
        valid: false,
        errors: ['检查过程出错']
      };
    }
  }

  /**
   * 初始化存储（首次使用时调用）
   * 
   * @returns 是否初始化成功
   */
  static async initialize(): Promise<boolean> {
    try {
      // 检查是否已初始化
      const version = await this.load<string>(STORAGE_KEYS.DATA_VERSION);
      
      if (!version) {
        // 首次初始化
        console.log('[Storage] 首次初始化存储');
        await this.save(STORAGE_KEYS.DATA_VERSION, DATA_VERSION, false);
      } else if (version !== DATA_VERSION) {
        // 版本升级
        console.log(`[Storage] 数据版本升级: ${version} -> ${DATA_VERSION}`);
        await this.migrate(version, DATA_VERSION);
        await this.save(STORAGE_KEYS.DATA_VERSION, DATA_VERSION, false);
      }

      // 检查数据完整性
      const integrity = await this.checkIntegrity();
      if (!integrity.valid) {
        console.warn('[Storage] 数据完整性检查失败，尝试修复', integrity.errors);
        // 这里可以添加自动修复逻辑
      }

      console.log('[Storage] 存储初始化成功');
      return true;
    } catch (error) {
      console.error('[Storage] 存储初始化失败', error);
      throw new AppError(
        ERROR_CODES.SYSTEM_ERROR,
        '存储初始化失败',
        error
      );
    }
  }

  /**
   * 数据迁移（版本升级时调用）
   * 
   * @param fromVersion 源版本
   * @param toVersion 目标版本
   * @returns 是否迁移成功
   */
  private static async migrate(fromVersion: string, toVersion: string): Promise<boolean> {
    console.log(`[Storage] 开始数据迁移: ${fromVersion} -> ${toVersion}`);
    
    try {
      // 这里可以根据版本号执行不同的迁移逻辑
      // 例如：
      // if (fromVersion === '0.9.0' && toVersion === '1.0.0') {
      //   await this.migrateFrom090To100();
      // }
      
      console.log('[Storage] 数据迁移成功');
      return true;
    } catch (error) {
      console.error('[Storage] 数据迁移失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '数据迁移失败',
        error
      );
    }
  }

  /**
   * 导出数据为 JSON 字符串
   * 
   * @returns JSON 字符串
   */
  static async exportToJson(): Promise<string> {
    try {
      const backupJson = await this.backup();
      console.log('[Storage] 导出数据成功');
      return backupJson;
    } catch (error) {
      console.error('[Storage] 导出数据失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '导出数据失败',
        error
      );
    }
  }

  /**
   * 从 JSON 字符串导入数据
   * 
   * @param jsonData JSON 字符串
   * @returns 是否导入成功
   */
  static async importFromJson(jsonData: string): Promise<boolean> {
    try {
      // 恢复数据
      await this.restore(jsonData);
      console.log('[Storage] 导入数据成功');
      return true;
    } catch (error) {
      console.error('[Storage] 导入数据失败', error);
      throw new AppError(
        ERROR_CODES.OPERATION_FAILED,
        '导入数据失败',
        error
      );
    }
  }

  /**
   * 获取数据大小（字节）
   * 
   * @param key 存储键名
   * @returns 数据大小
   */
  static getDataSize(key: string): number {
    try {
      const value = uni.getStorageSync(key);
      if (!value) return 0;
      
      // 计算字符串字节大小
      return new Blob([value]).size;
    } catch (error) {
      console.error(`[Storage] 获取数据大小失败: ${key}`, error);
      return 0;
    }
  }

  /**
   * 批量保存数据
   * 
   * @param items 要保存的数据项数组
   * @returns 保存结果
   */
  static async batchSave(items: Array<{ key: string; data: any }>): Promise<{
    success: number;
    failed: number;
    errors: Array<{ key: string; error: string }>;
  }> {
    let success = 0;
    let failed = 0;
    const errors: Array<{ key: string; error: string }> = [];

    for (const item of items) {
      try {
        await this.save(item.key, item.data, false);
        success++;
      } catch (error) {
        failed++;
        errors.push({
          key: item.key,
          error: error instanceof Error ? error.message : '未知错误'
        });
      }
    }

    console.log(`[Storage] 批量保存完成: 成功 ${success}, 失败 ${failed}`);
    return { success, failed, errors };
  }

  /**
   * 批量读取数据
   * 
   * @param keys 要读取的键名数组
   * @returns 读取结果
   */
  static async batchLoad<T = any>(keys: string[]): Promise<Record<string, T>> {
    const result: Record<string, T> = {};

    for (const key of keys) {
      try {
        const data = await this.load<T>(key);
        if (data !== undefined) {
          result[key] = data;
        }
      } catch (error) {
        console.warn(`[Storage] 批量读取失败: ${key}`, error);
      }
    }

    console.log(`[Storage] 批量读取完成: ${Object.keys(result).length}/${keys.length}`);
    return result;
  }
}

/**
 * 导出存储服务实例
 */
export default StorageService;
