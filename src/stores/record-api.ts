/**
 * 活动记录 Store - API集成版本
 * 
 * 管理宠物活动记录的状态和操作，集成后端API
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { AnyRecord, CreateRecordInput, UpdateRecordInput } from '@/types';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';
import { RecordApi, ApiUtils } from '@/services/api.service';

/**
 * 生成唯一 ID
 */
function generateId(): string {
  return `record_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export const useRecordStore = defineStore('record', () => {
  // ==================== State ====================
  
  /** 所有记录列表 */
  const records = ref<AnyRecord[]>([]);
  
  /** 加载状态 */
  const loading = ref(false);
  
  /** 错误信息 */
  const error = ref<string | null>(null);

  // ==================== Getters ====================
  
  /** 记录数量 */
  const recordCount = computed(() => records.value.length);
  
  /** 按宠物分组的记录 */
  const recordsByPet = computed(() => {
    const groups: Record<string, AnyRecord[]> = {};
    records.value.forEach(record => {
      if (!groups[record.petId]) {
        groups[record.petId] = [];
      }
      groups[record.petId].push(record);
    });
    return groups;
  });
  
  /** 按类型分组的记录 */
  const recordsByType = computed(() => {
    const groups: Record<string, AnyRecord[]> = {};
    records.value.forEach(record => {
      if (!groups[record.type]) {
        groups[record.type] = [];
      }
      groups[record.type].push(record);
    });
    return groups;
  });

  // ==================== Actions ====================
  
  /**
   * 加载记录数据 - API集成版本
   */
  async function loadRecords(petId?: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      // 优先尝试从 API 加载
      if (ApiUtils.isAuthenticated()) {
        const response = await RecordApi.list(petId ? { petId } : undefined);
        if (response.success && response.data) {
          records.value = response.data;
          console.log('[RecordStore] 从 API 加载记录成功', records.value.length);
          
          // 同步到本地存储作为备份
          await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
          return;
        }
      }
      
      // API 失败或用户未登录，回退到本地存储
      console.log('[RecordStore] 回退到本地存储加载');
      await loadRecordsFromStorage();
      
    } catch (err) {
      error.value = '加载记录失败';
      handleError(err, { customMessage: error.value });
      
      // 出错时回退到本地存储
      try {
        await loadRecordsFromStorage();
      } catch (storageErr) {
        console.error('[RecordStore] 本地存储也失败:', storageErr);
      }
      
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 从本地存储加载记录
   */
  async function loadRecordsFromStorage(): Promise<void> {
    try {
      const loadedRecords = await StorageService.load<AnyRecord[]>(
        STORAGE_KEYS.ALL_RECORDS,
        []
      );
      records.value = loadedRecords;
      console.log('[RecordStore] 从本地存储加载记录成功', records.value.length);
    } catch (err) {
      error.value = '加载记录失败';
      handleError(err, { customMessage: error.value });
      throw err;
    }
  }
  
  /**
   * 获取指定宠物的记录
   */
  function getRecordsByPet(petId: string): AnyRecord[] {
    return records.value.filter(record => record.petId === petId);
  }
  
  /**
   * 获取指定类型的记录
   */
  function getRecordsByType(type: string): AnyRecord[] {
    return records.value.filter(record => record.type === type);
  }
  
  /**
   * 获取最近的记录
   */
  function recentRecords(limit: number = 10): AnyRecord[] {
    return records.value
      .sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`);
        const dateB = new Date(`${b.date} ${b.time}`);
        return dateB.getTime() - dateA.getTime();
      })
      .slice(0, limit);
  }
  
  /**
   * 添加记录 - API集成版本
   */
  async function addRecord(input: CreateRecordInput): Promise<AnyRecord> {
    loading.value = true;
    error.value = null;
    
    try {
      // 验证数据
      const validation = Validator.validateRecord(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      let newRecord: AnyRecord;
      
      // 如果用户已登录，优先使用 API
      if (ApiUtils.isAuthenticated()) {
        const response = await RecordApi.create(input);
        if (!response.success || !response.data) {
          throw createError(
            ERROR_CODES.OPERATION_FAILED,
            response.error || '创建记录失败'
          );
        }
        newRecord = response.data;
      } else {
        // 未登录时使用本地存储
        const now = new Date().toISOString();
        newRecord = {
          id: generateId(),
          ...input,
          createdAt: now,
          updatedAt: now
        } as AnyRecord;
        
        // 添加到列表
        records.value.push(newRecord);
        
        // 保存到存储
        await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      }
      
      console.log('[RecordStore] 添加记录成功', newRecord.id);
      
      uni.showToast({
        title: '记录添加成功',
        icon: 'success'
      });
      
      return newRecord;
    } catch (err) {
      error.value = '添加记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 更新记录 - API集成版本
   */
  async function updateRecord(id: string, input: UpdateRecordInput): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = records.value.findIndex(r => r.id === id);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '记录不存在'
        );
      }
      
      // 如果用户已登录，优先使用 API
      if (ApiUtils.isAuthenticated()) {
        const response = await RecordApi.update(id, input);
        if (!response.success) {
          throw createError(
            ERROR_CODES.OPERATION_FAILED,
            response.error || '更新记录失败'
          );
        }
        
        // 更新本地数据
        const updatedRecord = response.data || { ...records.value[index], ...input };
        records.value[index] = updatedRecord;
      } else {
        // 未登录时更新本地存储
        const updatedRecord: AnyRecord = {
          ...records.value[index],
          ...input,
          updatedAt: new Date().toISOString()
        } as AnyRecord;
        
        records.value[index] = updatedRecord;
        
        // 保存到存储
        await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      }
      
      console.log('[RecordStore] 更新记录成功', id);
      
      uni.showToast({
        title: '记录更新成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '更新记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 删除记录 - API集成版本
   */
  async function deleteRecord(id: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = records.value.findIndex(r => r.id === id);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '记录不存在'
        );
      }
      
      // 如果用户已登录，优先使用 API
      if (ApiUtils.isAuthenticated()) {
        const response = await RecordApi.remove(id);
        if (!response.success) {
          throw createError(
            ERROR_CODES.OPERATION_FAILED,
            response.error || '删除记录失败'
          );
        }
      }
      
      // 删除记录
      records.value.splice(index, 1);
      
      // 如果未登录，保存到本地存储
      if (!ApiUtils.isAuthenticated()) {
        await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      }
      
      console.log('[RecordStore] 删除记录成功', id);
      
      uni.showToast({
        title: '记录删除成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '删除记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 根据 ID 获取记录
   */
  function getRecordById(id: string): AnyRecord | undefined {
    return records.value.find(r => r.id === id);
  }
  
  /**
   * 清空所有数据
   */
  async function clearAll(): Promise<void> {
    try {
      records.value = [];
      error.value = null;
      
      await StorageService.remove(STORAGE_KEYS.ALL_RECORDS);
      
      console.log('[RecordStore] 清空所有记录成功');
    } catch (err) {
      handleError(err);
      throw err;
    }
  }

  // ==================== Return ====================
  
  return {
    // State
    records,
    loading,
    error,
    
    // Getters
    recordCount,
    recordsByPet,
    recordsByType,
    
    // Actions
    loadRecords,
    getRecordsByPet,
    getRecordsByType,
    recentRecords,
    addRecord,
    updateRecord,
    deleteRecord,
    getRecordById,
    clearAll
  };
});