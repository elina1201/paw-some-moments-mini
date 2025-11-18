/**
 * 健康档案 Store - API集成版本
 * 
 * 管理宠物健康档案的状态和操作，支持API和本地存储双重模式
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
import ApiService from '@/services/api.service';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS, VACCINE_STATUS, VACCINE_REMINDER_DAYS } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';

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

export const useHealthStore = defineStore('health-api', () => {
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
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 从API加载数据
        const [vaccinesData, weightsData, medicalsData] = await Promise.all([
          ApiService.get('/api/health/vaccines', { params: { petId } }),
          ApiService.get('/api/health/weights', { params: { petId } }),
          ApiService.get('/api/health/medicals', { params: { petId } })
        ]);
        
        vaccines.value = vaccinesData.data || [];
        weights.value = weightsData.data || [];
        medicals.value = medicalsData.data || [];
        
        // 同步到本地存储
        await Promise.all([
          StorageService.save(STORAGE_KEYS.VACCINE_RECORDS, vaccines.value, false),
          StorageService.save(STORAGE_KEYS.WEIGHT_RECORDS, weights.value, false),
          StorageService.save(STORAGE_KEYS.MEDICAL_RECORDS, medicals.value, false)
        ]);
        
        console.log('[HealthStore] 从API加载健康数据成功');
      } else {
        // 从本地存储加载
        const [loadedVaccines, loadedWeights, loadedMedicals] = await Promise.all([
          StorageService.load<VaccineRecord[]>(STORAGE_KEYS.VACCINE_RECORDS, []),
          StorageService.load<WeightRecord[]>(STORAGE_KEYS.WEIGHT_RECORDS, []),
          StorageService.load<MedicalRecord[]>(STORAGE_KEYS.MEDICAL_RECORDS, [])
        ]);
        
        if (petId) {
          vaccines.value = loadedVaccines.filter(v => v.petId === petId);
          weights.value = loadedWeights.filter(w => w.petId === petId);
          medicals.value = loadedMedicals.filter(m => m.petId === petId);
        } else {
          vaccines.value = loadedVaccines;
          weights.value = loadedWeights;
          medicals.value = loadedMedicals;
        }
        
        console.log('[HealthStore] 从本地存储加载健康数据成功');
      }
      
      // 更新疫苗状态
      updateVaccineStatuses();
      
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
      
      const isOnline = await ApiService.isOnline();
      let newVaccine: VaccineRecord;
      
      if (isOnline) {
        // 通过API创建
        const response = await ApiService.post('/api/health/vaccines', input);
        newVaccine = response.data;
      } else {
        // 本地创建
        const now = new Date().toISOString();
        newVaccine = {
          id: `vaccine_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          ...input,
          status: calculateVaccineStatus(input.nextDue),
          createdAt: now,
          updatedAt: now
        };
      }
      
      // 添加到列表
      vaccines.value.push(newVaccine);
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.VACCINE_RECORDS, vaccines.value, false);
      
      // 更新疫苗状态
      updateVaccineStatuses();
      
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
      
      const isOnline = await ApiService.isOnline();
      let newWeight: WeightRecord;
      
      if (isOnline) {
        // 通过API创建
        const response = await ApiService.post('/api/health/weights', input);
        newWeight = response.data;
      } else {
        // 本地创建
        newWeight = {
          id: `weight_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          ...input
        };
      }
      
      // 添加到列表
      weights.value.push(newWeight);
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.WEIGHT_RECORDS, weights.value, false);
      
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
      
      const isOnline = await ApiService.isOnline();
      let newMedical: MedicalRecord;
      
      if (isOnline) {
        // 通过API创建
        const response = await ApiService.post('/api/health/medicals', input);
        newMedical = response.data;
      } else {
        // 本地创建
        const now = new Date().toISOString();
        newMedical = {
          id: `medical_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          ...input,
          createdAt: now,
          updatedAt: now
        };
      }
      
      // 添加到列表
      medicals.value.push(newMedical);
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.MEDICAL_RECORDS, medicals.value, false);
      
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
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API删除
        await ApiService.delete(`/api/health/vaccines/${vaccineId}`);
      }
      
      // 从列表中删除
      vaccines.value.splice(index, 1);
      
      // 保存到本地存储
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
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API删除
        await ApiService.delete(`/api/health/weights/${weightId}`);
      }
      
      // 从列表中删除
      weights.value.splice(index, 1);
      
      // 保存到本地存储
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
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API删除
        await ApiService.delete(`/api/health/medicals/${medicalId}`);
      }
      
      // 从列表中删除
      medicals.value.splice(index, 1);
      
      // 保存到本地存储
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
      
      await Promise.all([
        StorageService.remove(STORAGE_KEYS.VACCINE_RECORDS),
        StorageService.remove(STORAGE_KEYS.WEIGHT_RECORDS),
        StorageService.remove(STORAGE_KEYS.MEDICAL_RECORDS)
      ]);
      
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