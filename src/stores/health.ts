/**
 * 健康档案 Store
 * 
 * 管理宠物健康档案的状态和操作
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type {
  VaccineRecord,
  WeightRecord,
  MedicalRecord,
  CreateVaccineInput,
  CreateWeightInput,
  CreateMedicalInput,
  WeightTrend
} from '@/types';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS, VACCINE_STATUS, VACCINE_REMINDER_DAYS } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';

/**
 * 生成唯一 ID
 */
function generateId(): string {
  return `health_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 计算疫苗状态
 */
function calculateVaccineStatus(nextDue: string): 'completed' | 'due_soon' | 'overdue' {
  const dueDate = new Date(nextDue);
  const today = new Date();
  const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return VACCINE_STATUS.OVERDUE;
  } else if (diffDays <= VACCINE_REMINDER_DAYS.DUE_SOON) {
    return VACCINE_STATUS.DUE_SOON;
  } else {
    return VACCINE_STATUS.COMPLETED;
  }
}

export const useHealthStore = defineStore('health', () => {
  // ==================== State ====================
  
  /** 疫苗记录列表 */
  const vaccines = ref<VaccineRecord[]>([]);
  
  /** 体重记录列表 */
  const weights = ref<WeightRecord[]>([]);
  
  /** 医疗记录列表 */
  const medicals = ref<MedicalRecord[]>([]);
  
  /** 加载状态 */
  const loading = ref(false);
  
  /** 错误信息 */
  const error = ref<string | null>(null);

  // ==================== Getters ====================
  
  /**
   * 过期的疫苗
   */
  const overdueVaccines = computed(() => {
    return vaccines.value.filter(v => v.status === VACCINE_STATUS.OVERDUE);
  });
  
  /**
   * 即将到期的疫苗
   */
  const dueSoonVaccines = computed(() => {
    return vaccines.value.filter(v => v.status === VACCINE_STATUS.DUE_SOON);
  });
  
  /**
   * 体重趋势
   */
  const weightTrend = computed(() => {
    return (petId: string): WeightTrend | null => {
      const petWeights = weights.value
        .filter(w => w.petId === petId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      if (petWeights.length === 0) return null;
      
      const current = petWeights[0].weight;
      const previous = petWeights.length > 1 ? petWeights[1].weight : current;
      const change = current - previous;
      const changePercentage = previous > 0 ? (change / previous) * 100 : 0;
      
      let trend: 'up' | 'down' | 'stable' = 'stable';
      if (change > 0.1) trend = 'up';
      else if (change < -0.1) trend = 'down';
      
      return {
        current,
        previous,
        change,
        changePercentage,
        trend,
        history: petWeights
      };
    };
  });
  
  /**
   * 根据宠物 ID 获取疫苗记录
   */
  const getVaccinesByPetId = computed(() => {
    return (petId: string) => {
      return vaccines.value.filter(v => v.petId === petId);
    };
  });
  
  /**
   * 根据宠物 ID 获取体重记录
   */
  const getWeightsByPetId = computed(() => {
    return (petId: string) => {
      return weights.value
        .filter(w => w.petId === petId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    };
  });
  
  /**
   * 根据宠物 ID 获取医疗记录
   */
  const getMedicalsByPetId = computed(() => {
    return (petId: string) => {
      return medicals.value
        .filter(m => m.petId === petId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    };
  });

  // ==================== Actions ====================
  
  /**
   * 加载健康数据
   */
  async function loadHealthData(petId?: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      // 加载疫苗记录
      const loadedVaccines = await StorageService.load<VaccineRecord[]>(
        STORAGE_KEYS.VACCINE_RECORDS,
        []
      );
      
      // 加载体重记录
      const loadedWeights = await StorageService.load<WeightRecord[]>(
        STORAGE_KEYS.WEIGHT_RECORDS,
        []
      );
      
      // 加载医疗记录
      const loadedMedicals = await StorageService.load<MedicalRecord[]>(
        STORAGE_KEYS.MEDICAL_RECORDS,
        []
      );
      
      // 过滤数据
      if (petId) {
        vaccines.value = loadedVaccines.filter(v => v.petId === petId);
        weights.value = loadedWeights.filter(w => w.petId === petId);
        medicals.value = loadedMedicals.filter(m => m.petId === petId);
      } else {
        vaccines.value = loadedVaccines;
        weights.value = loadedWeights;
        medicals.value = loadedMedicals;
      }
      
      // 更新疫苗状态
      updateVaccineStatuses();
      
      console.log('[HealthStore] 加载健康数据成功');
    } catch (err) {
      error.value = '加载健康数据失败';
      handleError(err, { customMessage: error.value });
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 更新疫苗状态
   */
  function updateVaccineStatuses(): void {
    vaccines.value.forEach(vaccine => {
      vaccine.status = calculateVaccineStatus(vaccine.nextDue);
    });
  }
  
  /**
   * 添加疫苗记录
   */
  async function addVaccine(input: CreateVaccineInput): Promise<VaccineRecord> {
    loading.value = true;
    error.value = null;
    
    try {
      // 验证数据
      const validation = Validator.validateVaccineRecord(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      // 创建疫苗记录
      const now = new Date().toISOString();
      const newVaccine: VaccineRecord = {
        id: generateId(),
        ...input,
        status: calculateVaccineStatus(input.nextDue),
        createdAt: now,
        updatedAt: now
      };
      
      // 添加到列表
      vaccines.value.push(newVaccine);
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.VACCINE_RECORDS, vaccines.value, false);
      
      console.log('[HealthStore] 添加疫苗记录成功', newVaccine.id);
      
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      return newVaccine;
    } catch (err) {
      error.value = '添加疫苗记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 添加体重记录
   */
  async function addWeight(input: CreateWeightInput): Promise<WeightRecord> {
    loading.value = true;
    error.value = null;
    
    try {
      // 验证数据
      const validation = Validator.validateWeightRecord(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      // 创建体重记录
      const now = new Date().toISOString();
      const newWeight: WeightRecord = {
        id: generateId(),
        ...input,
        createdAt: now
      };
      
      // 添加到列表
      weights.value.push(newWeight);
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.WEIGHT_RECORDS, weights.value, false);
      
      console.log('[HealthStore] 添加体重记录成功', newWeight.id);
      
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      return newWeight;
    } catch (err) {
      error.value = '添加体重记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 添加医疗记录
   */
  async function addMedical(input: CreateMedicalInput): Promise<MedicalRecord> {
    loading.value = true;
    error.value = null;
    
    try {
      // 验证数据
      const validation = Validator.validateMedicalRecord(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      // 创建医疗记录
      const now = new Date().toISOString();
      const newMedical: MedicalRecord = {
        id: generateId(),
        ...input,
        createdAt: now,
        updatedAt: now
      };
      
      // 添加到列表
      medicals.value.push(newMedical);
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.MEDICAL_RECORDS, medicals.value, false);
      
      console.log('[HealthStore] 添加医疗记录成功', newMedical.id);
      
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      return newMedical;
    } catch (err) {
      error.value = '添加医疗记录失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 删除疫苗记录
   */
  async function deleteVaccine(vaccineId: string): Promise<void> {
    try {
      const index = vaccines.value.findIndex(v => v.id === vaccineId);
      if (index === -1) {
        throw createError(ERROR_CODES.RESOURCE_NOT_FOUND, '疫苗记录不存在');
      }
      
      vaccines.value.splice(index, 1);
      await StorageService.save(STORAGE_KEYS.VACCINE_RECORDS, vaccines.value, false);
      
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (err) {
      handleError(err);
      throw err;
    }
  }
  
  /**
   * 删除体重记录
   */
  async function deleteWeight(weightId: string): Promise<void> {
    try {
      const index = weights.value.findIndex(w => w.id === weightId);
      if (index === -1) {
        throw createError(ERROR_CODES.RESOURCE_NOT_FOUND, '体重记录不存在');
      }
      
      weights.value.splice(index, 1);
      await StorageService.save(STORAGE_KEYS.WEIGHT_RECORDS, weights.value, false);
      
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (err) {
      handleError(err);
      throw err;
    }
  }
  
  /**
   * 删除医疗记录
   */
  async function deleteMedical(medicalId: string): Promise<void> {
    try {
      const index = medicals.value.findIndex(m => m.id === medicalId);
      if (index === -1) {
        throw createError(ERROR_CODES.RESOURCE_NOT_FOUND, '医疗记录不存在');
      }
      
      medicals.value.splice(index, 1);
      await StorageService.save(STORAGE_KEYS.MEDICAL_RECORDS, medicals.value, false);
      
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (err) {
      handleError(err);
      throw err;
    }
  }
  
  /**
   * 清空所有数据
   */
  async function clearAll(): Promise<void> {
    try {
      vaccines.value = [];
      weights.value = [];
      medicals.value = [];
      error.value = null;
      
      await StorageService.remove(STORAGE_KEYS.VACCINE_RECORDS);
      await StorageService.remove(STORAGE_KEYS.WEIGHT_RECORDS);
      await StorageService.remove(STORAGE_KEYS.MEDICAL_RECORDS);
      
      console.log('[HealthStore] 清空所有数据成功');
    } catch (err) {
      handleError(err);
      throw err;
    }
  }

  // ==================== Return ====================
  
  return {
    // State
    vaccines,
    weights,
    medicals,
    loading,
    error,
    
    // Getters
    overdueVaccines,
    dueSoonVaccines,
    weightTrend,
    getVaccinesByPetId,
    getWeightsByPetId,
    getMedicalsByPetId,
    
    // Actions
    loadHealthData,
    updateVaccineStatuses,
    addVaccine,
    addWeight,
    addMedical,
    deleteVaccine,
    deleteWeight,
    deleteMedical,
    clearAll
  };
});
