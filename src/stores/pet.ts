/**
 * 宠物信息 Store
 * 
 * 管理宠物信息的状态和操作
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { PetInfo, CreatePetInput, UpdatePetInput } from '@/types';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS, DEFAULTS } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';

/**
 * 生成唯一 ID
 */
function generateId(): string {
  return `pet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 计算宠物年龄
 */
function calculateAge(birthday: string): string {
  const birth = new Date(birthday);
  const today = new Date();
  const years = today.getFullYear() - birth.getFullYear();
  const months = today.getMonth() - birth.getMonth();
  
  if (months < 0) {
    return `${years - 1}岁${12 + months}个月`;
  }
  
  return `${years}岁${months}个月`;
}

/**
 * 计算陪伴天数
 */
function calculateDaysWithPet(adoptDate: string): number {
  const adopt = new Date(adoptDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - adopt.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export const usePetStore = defineStore('pet', () => {
  // ==================== State ====================
  
  /** 当前选中的宠物 */
  const currentPet = ref<PetInfo | null>(null);
  
  /** 所有宠物列表 */
  const pets = ref<PetInfo[]>([]);
  
  /** 加载状态 */
  const loading = ref(false);
  
  /** 错误信息 */
  const error = ref<string | null>(null);

  // ==================== Getters ====================
  
  /** 当前宠物年龄 */
  const currentPetAge = computed(() => {
    if (!currentPet.value?.birthday) return '';
    return calculateAge(currentPet.value.birthday);
  });
  
  /** 当前宠物陪伴天数 */
  const daysWithCurrentPet = computed(() => {
    if (!currentPet.value?.adoptDate) return 0;
    return calculateDaysWithPet(currentPet.value.adoptDate);
  });
  
  /** 当前宠物统计信息 */
  const currentPetStats = computed(() => {
    if (!currentPet.value) return null;
    
    return {
      age: currentPetAge.value,
      daysWithPet: daysWithCurrentPet.value,
      weight: currentPet.value.weight,
      status: currentPet.value.status
    };
  });
  
  /** 是否有宠物 */
  const hasPets = computed(() => pets.value.length > 0);
  
  /** 宠物数量 */
  const petCount = computed(() => pets.value.length);

  // ==================== Actions ====================
  
  /**
   * 加载所有宠物信息
   */
  async function loadPets(): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      // 从存储加载宠物列表
      const loadedPets = await StorageService.load<PetInfo[]>(
        STORAGE_KEYS.PETS,
        []
      );
      
      pets.value = loadedPets;
      
      // 加载当前选中的宠物 ID
      const currentPetId = await StorageService.load<string>(
        STORAGE_KEYS.CURRENT_PET_ID
      );
      
      if (currentPetId) {
        // 设置当前宠物
        const pet = pets.value.find(p => p.id === currentPetId);
        if (pet) {
          currentPet.value = pet;
        } else if (pets.value.length > 0) {
          // 如果找不到，使用第一个宠物
          currentPet.value = pets.value[0];
          await StorageService.save(STORAGE_KEYS.CURRENT_PET_ID, pets.value[0].id, false);
        }
      } else if (pets.value.length > 0) {
        // 如果没有选中的宠物，使用第一个
        currentPet.value = pets.value[0];
        await StorageService.save(STORAGE_KEYS.CURRENT_PET_ID, pets.value[0].id, false);
      }
      
      console.log('[PetStore] 加载宠物信息成功', pets.value.length);
    } catch (err) {
      error.value = '加载宠物信息失败';
      handleError(err, { customMessage: error.value });
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 设置当前宠物
   */
  async function setCurrentPet(petId: string): Promise<void> {
    try {
      const pet = pets.value.find(p => p.id === petId);
      
      if (!pet) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '宠物不存在'
        );
      }
      
      currentPet.value = pet;
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.CURRENT_PET_ID, petId, false);
      
      console.log('[PetStore] 切换当前宠物', petId);
    } catch (err) {
      handleError(err);
      throw err;
    }
  }
  
  /**
   * 添加新宠物
   */
  async function addPet(input: CreatePetInput): Promise<PetInfo> {
    loading.value = true;
    error.value = null;
    
    try {
      // 验证数据
      const validation = Validator.validatePetInfo(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      // 创建宠物对象
      const now = new Date().toISOString();
      const newPet: PetInfo = {
        id: generateId(),
        ...input,
        avatar: input.avatar || DEFAULTS.DEFAULT_AVATAR,
        status: input.status || DEFAULTS.DEFAULT_HEALTH_STATUS,
        createdAt: now,
        updatedAt: now
      };
      
      // 添加到列表
      pets.value.push(newPet);
      
      // 如果是第一个宠物，设置为当前宠物
      if (pets.value.length === 1) {
        currentPet.value = newPet;
        await StorageService.save(STORAGE_KEYS.CURRENT_PET_ID, newPet.id, false);
      }
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.PETS, pets.value, false);
      
      console.log('[PetStore] 添加宠物成功', newPet.id);
      
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      return newPet;
    } catch (err) {
      error.value = '添加宠物失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 更新宠物信息
   */
  async function updatePet(petId: string, input: UpdatePetInput): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = pets.value.findIndex(p => p.id === petId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '宠物不存在'
        );
      }
      
      // 验证数据
      const validation = Validator.validatePetInfo({
        ...pets.value[index],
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
      
      // 更新宠物信息
      const updatedPet: PetInfo = {
        ...pets.value[index],
        ...input,
        updatedAt: new Date().toISOString()
      };
      
      pets.value[index] = updatedPet;
      
      // 如果是当前宠物，更新当前宠物
      if (currentPet.value?.id === petId) {
        currentPet.value = updatedPet;
      }
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.PETS, pets.value, false);
      
      console.log('[PetStore] 更新宠物信息成功', petId);
      
      uni.showToast({
        title: '保存成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '更新宠物信息失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 删除宠物
   */
  async function deletePet(petId: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = pets.value.findIndex(p => p.id === petId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '宠物不存在'
        );
      }
      
      // 删除宠物
      pets.value.splice(index, 1);
      
      // 如果删除的是当前宠物，切换到第一个宠物
      if (currentPet.value?.id === petId) {
        if (pets.value.length > 0) {
          currentPet.value = pets.value[0];
          await StorageService.save(STORAGE_KEYS.CURRENT_PET_ID, pets.value[0].id, false);
        } else {
          currentPet.value = null;
          await StorageService.remove(STORAGE_KEYS.CURRENT_PET_ID);
        }
      }
      
      // 保存到存储
      await StorageService.save(STORAGE_KEYS.PETS, pets.value, false);
      
      console.log('[PetStore] 删除宠物成功', petId);
      
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '删除宠物失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 根据 ID 获取宠物
   */
  function getPetById(petId: string): PetInfo | undefined {
    return pets.value.find(p => p.id === petId);
  }
  
  /**
   * 清空所有数据
   */
  async function clearAll(): Promise<void> {
    try {
      currentPet.value = null;
      pets.value = [];
      error.value = null;
      
      await StorageService.remove(STORAGE_KEYS.PETS);
      await StorageService.remove(STORAGE_KEYS.CURRENT_PET_ID);
      
      console.log('[PetStore] 清空所有数据成功');
    } catch (err) {
      handleError(err);
      throw err;
    }
  }

  // ==================== Return ====================
  
  return {
    // State
    currentPet,
    pets,
    loading,
    error,
    
    // Getters
    currentPetAge,
    daysWithCurrentPet,
    currentPetStats,
    hasPets,
    petCount,
    
    // Actions
    loadPets,
    setCurrentPet,
    addPet,
    updatePet,
    deletePet,
    getPetById,
    clearAll
  };
});
