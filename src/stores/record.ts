/**
 * 活动记录 Store
 * 
 * 管理宠物活动记录的状态和操作
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type {
  AnyRecord,
  CreateRecordInput,
  UpdateRecordInput,
  RecordType,
  Statistics,
  FeedingStatistics,
  WalkingStatistics,
  StatisticsPeriod
} from '@/types';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS, RECORD_TYPES } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';

/**
 * 生成唯一 ID
 */
function generateId(): string {
  return `record_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 判断日期是否在指定周期内
 */
function isDateInPeriod(date: string, period: StatisticsPeriod): boolean {
  const recordDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  switch (period) {
    case 'day':
      return recordDate.toDateString() === today.toDateString();
      
    case 'week': {
      const weekAgo = new Date(today);
      weekAgo.setDate(today.getDate() - 7);
      return recordDate >= weekAgo && recordDate <= today;
    }
      
    case 'month': {
      const monthAgo = new Date(today);
      monthAgo.setMonth(today.getMonth() - 1);
      return recordDate >= monthAgo && recordDate <= today;
    }
      
    case 'year': {
      const yearAgo = new Date(today);
      yearAgo.setFullYear(today.getFullYear() - 1);
      return recordDate >= yearAgo && recordDate <= today;
    }
      
    default:
      return false;
  }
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
  
  /**
   * 根据类型获取记录
   */
  const getRecordsByType = computed(() => {
    return (type: RecordType) => {
      return records.value.filter(r => r.type === type);
    };
  });
  
  /**
   * 根据日期获取记录
   */
  const getRecordsByDate = computed(() => {
    return (date: string) => {
      return records.value.filter(r => r.date === date);
    };
  });
  
  /**
   * 根据宠物 ID 获取记录
   */
  const getRecordsByPetId = computed(() => {
    return (petId: string) => {
      return records.value.filter(r => r.petId === petId);
    };
  });
  
  /**
   * 获取最近的记录
   */
  const recentRecords = computed(() => {
    return (limit: number = 10) => {
      return [...records.value]
        .sort((a, b) => {
          const dateA = new Date(`${a.date} ${a.time}`);
          const dateB = new Date(`${b.date} ${b.time}`);
          return dateB.getTime() - dateA.getTime();
        })
        .slice(0, limit);
    };
  });

  // ==================== Actions ====================
  
  /**
   * 加载记录
   */
  async function loadRecords(petId?: string, type?: RecordType): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      // 从存储加载记录
      const loadedRecords = await StorageService.load<AnyRecord[]>(
        STORAGE_KEYS.ALL_RECORDS,
        []
      );
      
      // 过滤记录
      let filteredRecords = loadedRecords;
      
      if (petId) {
        filteredRecords = filteredRecords.filter(r => r.petId === petId);
      }
      
      if (type) {
        filteredRecords = filteredRecords.filter(r => r.type === type);
      }
      
      records.value = filteredRecords;
      
      console.log('[RecordStore] 加载记录成功', records.value.length);
    } catch (err) {
      error.value = '加载记录失败';
      handleError(err, { customMessage: error.value });
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 添加记录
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
      
      // 创建记录对象
      const now = new Date().toISOString();
      const newRecord: AnyRecord = {
        id: generateId(),
        ...input,
        createdAt: now,
        updatedAt: now
      } as AnyRecord;
      
      // 添加到列表
      records.value.push(newRecord);
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      
      console.log('[RecordStore] 添加记录成功', newRecord.id);
      
      uni.showToast({
        title: '添加成功',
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
   * 更新记录
   */
  async function updateRecord(recordId: string, input: UpdateRecordInput): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = records.value.findIndex(r => r.id === recordId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '记录不存在'
        );
      }
      
      // 验证数据
      const validation = Validator.validateRecord({
        ...records.value[index],
        ...input
      });
      
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      // 更新记录
      const updatedRecord: AnyRecord = {
        ...records.value[index],
        ...input,
        updatedAt: new Date().toISOString()
      } as AnyRecord;
      
      records.value[index] = updatedRecord;
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      
      console.log('[RecordStore] 更新记录成功', recordId);
      
      uni.showToast({
        title: '更新成功',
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
   * 删除记录
   */
  async function deleteRecord(recordId: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = records.value.findIndex(r => r.id === recordId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '记录不存在'
        );
      }
      
      // 删除记录
      records.value.splice(index, 1);
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      
      console.log('[RecordStore] 删除记录成功', recordId);
      
      uni.showToast({
        title: '删除成功',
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
   * 获取统计数据
   */
  function getStatistics(
    petId: string,
    type: RecordType,
    period: StatisticsPeriod = 'week'
  ): Statistics | FeedingStatistics | WalkingStatistics {
    // 过滤记录
    const filteredRecords = records.value.filter(
      r => r.petId === petId && r.type === type
    );
    
    // 计算各周期的数量
    const total = filteredRecords.length;
    const today = filteredRecords.filter(r => isDateInPeriod(r.date, 'day')).length;
    const week = filteredRecords.filter(r => isDateInPeriod(r.date, 'week')).length;
    const month = filteredRecords.filter(r => isDateInPeriod(r.date, 'month')).length;
    
    // 计算平均值
    const average = period === 'day' ? today :
                   period === 'week' ? week / 7 :
                   period === 'month' ? month / 30 : 0;
    
    // 计算趋势
    const previousPeriodRecords = filteredRecords.filter(r => {
      const recordDate = new Date(r.date);
      const today = new Date();
      const periodStart = new Date(today);
      const periodEnd = new Date(today);
      
      if (period === 'day') {
        periodStart.setDate(today.getDate() - 2);
        periodEnd.setDate(today.getDate() - 1);
      } else if (period === 'week') {
        periodStart.setDate(today.getDate() - 14);
        periodEnd.setDate(today.getDate() - 7);
      } else if (period === 'month') {
        periodStart.setMonth(today.getMonth() - 2);
        periodEnd.setMonth(today.getMonth() - 1);
      }
      
      return recordDate >= periodStart && recordDate <= periodEnd;
    }).length;
    
    const currentCount = period === 'day' ? today :
                        period === 'week' ? week :
                        period === 'month' ? month : 0;
    
    const trend = currentCount > previousPeriodRecords ? 'up' :
                 currentCount < previousPeriodRecords ? 'down' : 'stable';
    
    const trendPercentage = previousPeriodRecords > 0
      ? ((currentCount - previousPeriodRecords) / previousPeriodRecords) * 100
      : 0;
    
    // 基础统计数据
    const baseStats: Statistics = {
      total,
      today,
      week,
      month,
      average,
      trend,
      trendPercentage
    };
    
    // 喂食统计
    if (type === RECORD_TYPES.FEEDING) {
      const feedingRecords = filteredRecords as any[];
      const totalAmount = feedingRecords.reduce((sum, r) => sum + (r.amount || 0), 0);
      const todayAmount = feedingRecords
        .filter(r => isDateInPeriod(r.date, 'day'))
        .reduce((sum, r) => sum + (r.amount || 0), 0);
      const averageDailyAmount = totalAmount / (filteredRecords.length || 1);
      
      return {
        ...baseStats,
        totalAmount,
        todayAmount,
        averageDailyAmount
      } as FeedingStatistics;
    }
    
    // 散步统计
    if (type === RECORD_TYPES.WALKING) {
      const walkingRecords = filteredRecords as any[];
      const totalDuration = walkingRecords.reduce((sum, r) => sum + (r.duration || 0), 0);
      const totalDistance = walkingRecords.reduce((sum, r) => sum + (r.distance || 0), 0);
      const averageDuration = totalDuration / (filteredRecords.length || 1);
      const averageDistance = totalDistance / (filteredRecords.length || 1);
      
      return {
        ...baseStats,
        totalDuration,
        totalDistance,
        averageDuration,
        averageDistance
      } as WalkingStatistics;
    }
    
    return baseStats;
  }
  
  /**
   * 根据 ID 获取记录
   */
  function getRecordById(recordId: string): AnyRecord | undefined {
    return records.value.find(r => r.id === recordId);
  }
  
  /**
   * 批量删除记录
   */
  async function batchDeleteRecords(recordIds: string[]): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      // 过滤掉要删除的记录
      records.value = records.value.filter(r => !recordIds.includes(r.id));
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.ALL_RECORDS, records.value, false);
      
      console.log('[RecordStore] 批量删除记录成功', recordIds.length);
      
      uni.showToast({
        title: `删除了 ${recordIds.length} 条记录`,
        icon: 'success'
      });
    } catch (err) {
      error.value = '批量删除记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 清空所有数据
   */
  async function clearAll(): Promise<void> {
    try {
      records.value = [];
      error.value = null;
      
      await StorageService.remove(STORAGE_KEYS.ALL_RECORDS);
      
      console.log('[RecordStore] 清空所有数据成功');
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
    getRecordsByType,
    getRecordsByDate,
    getRecordsByPetId,
    recentRecords,
    
    // Actions
    loadRecords,
    addRecord,
    updateRecord,
    deleteRecord,
    getStatistics,
    getRecordById,
    batchDeleteRecords,
    clearAll
  };
});
