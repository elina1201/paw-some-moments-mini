/**
 * 相册 Store - API集成版本
 * 
 * 管理宠物照片的状态和操作，支持API和本地存储双重模式
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Photo, CreatePhotoInput, UpdatePhotoInput } from '@/types';
import ApiService from '@/services/api.service';
import StorageService from '@/services/storage.service';
import Validator from '@/services/validator';
import { STORAGE_KEYS, LIMITS } from '@/constants';
import { handleError, createError, ERROR_CODES } from '@/utils/error-handler';

export const useAlbumStore = defineStore('album-api', () => {
  // ==================== State ====================
  
  /** 照片列表 */
  const photos = ref<Photo[]>([]);
  
  /** 加载状态 */
  const loading = ref(false);
  
  /** 错误信息 */
  const error = ref<string | null>(null);

  // ==================== Getters ====================
  
  /**
   * 根据标签获取照片
   */
  const getPhotosByTag = computed(() => {
    return (tag: string) => {
      if (tag === '全部') {
        return photos.value;
      }
      return photos.value.filter(p => p.tags.includes(tag));
    };
  });
  
  /**
   * 根据日期获取照片
   */
  const getPhotosByDate = computed(() => {
    return (date: string) => {
      return photos.value.filter(p => p.date === date);
    };
  });
  
  /**
   * 根据宠物 ID 获取照片
   */
  const getPhotosByPetId = computed(() => {
    return (petId: string) => {
      return photos.value
        .filter(p => p.petId === petId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    };
  });
  
  /**
   * 照片总数
   */
  const photoCount = computed(() => photos.value.length);
  
  /**
   * 总点赞数
   */
  const totalLikes = computed(() => {
    return photos.value.reduce((sum, p) => sum + p.likes, 0);
  });

  // ==================== Actions ====================
  
  /**
   * 加载照片
   */
  async function loadPhotos(petId?: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 从API加载数据
        const response = await ApiService.get('/api/album/photos', { params: { petId } });
        photos.value = response.data || [];
        
        // 同步到本地存储
        await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
        
        console.log('[AlbumStore] 从API加载照片成功', photos.value.length);
      } else {
        // 从本地存储加载
        const loadedPhotos = await StorageService.load<Photo[]>(STORAGE_KEYS.PHOTOS, []);
        
        if (petId) {
          photos.value = loadedPhotos.filter(p => p.petId === petId);
        } else {
          photos.value = loadedPhotos;
        }
        
        console.log('[AlbumStore] 从本地存储加载照片成功', photos.value.length);
      }
    } catch (err) {
      error.value = '加载照片失败';
      handleError(err, { customMessage: error.value });
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 添加照片
   */
  async function addPhoto(input: CreatePhotoInput): Promise<Photo> {
    loading.value = true;
    error.value = null;
    
    try {
      // 检查照片数量限制
      if (photos.value.length >= LIMITS.MAX_IMAGES) {
        throw createError(
          ERROR_CODES.OPERATION_FAILED,
          `照片数量已达上限（${LIMITS.MAX_IMAGES}张）`
        );
      }
      
      // 验证数据
      const validation = Validator.validatePhoto(input);
      if (!validation.valid) {
        const errorMessage = Object.values(validation.errors).join(', ');
        throw createError(
          ERROR_CODES.VALIDATION_ERROR,
          errorMessage,
          validation.errors
        );
      }
      
      const isOnline = await ApiService.isOnline();
      let newPhoto: Photo;
      
      if (isOnline) {
        // 通过API创建
        const response = await ApiService.post('/api/album/photos', input);
        newPhoto = response.data;
      } else {
        // 本地创建
        const now = new Date().toISOString();
        newPhoto = {
          id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          ...input,
          likes: 0,
          createdAt: now,
          updatedAt: now
        };
      }
      
      // 添加到列表
      photos.value.unshift(newPhoto);
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
      
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      return newPhoto;
    } catch (err) {
      error.value = '添加照片失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 上传照片文件
   */
  async function uploadPhotoFile(file: File): Promise<string> {
    loading.value = true;
    error.value = null;
    
    try {
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API上传
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await ApiService.post('/api/album/photos/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        
        return response.data.url;
      } else {
        // 离线状态，返回本地URL
        return URL.createObjectURL(file);
      }
    } catch (err) {
      error.value = '上传照片失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 更新照片
   */
  async function updatePhoto(photoId: string, input: UpdatePhotoInput): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = photos.value.findIndex(p => p.id === photoId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '照片不存在'
        );
      }
      
      // 验证数据
      const validation = Validator.validatePhoto({
        ...photos.value[index],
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
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API更新
        await ApiService.put(`/api/album/photos/${photoId}`, input);
      }
      
      // 更新本地数据
      const updatedPhoto: Photo = {
        ...photos.value[index],
        ...input,
        updatedAt: new Date().toISOString()
      };
      
      photos.value[index] = updatedPhoto;
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
      
      uni.showToast({
        title: '更新成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '更新照片失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 删除照片
   */
  async function deletePhoto(photoId: string): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const index = photos.value.findIndex(p => p.id === photoId);
      
      if (index === -1) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '照片不存在'
        );
      }
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API删除
        await ApiService.delete(`/api/album/photos/${photoId}`);
      }
      
      // 从列表中删除
      photos.value.splice(index, 1);
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
      
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (err) {
      error.value = '删除照片失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 点赞照片
   */
  async function likePhoto(photoId: string): Promise<void> {
    try {
      const photo = photos.value.find(p => p.id === photoId);
      
      if (!photo) {
        throw createError(
          ERROR_CODES.RESOURCE_NOT_FOUND,
          '照片不存在'
        );
      }
      
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API更新点赞数
        await ApiService.put(`/api/album/photos/${photoId}`, { 
          likes: photo.likes + 1 
        });
      }
      
      // 更新本地数据
      photo.likes++;
      photo.updatedAt = new Date().toISOString();
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
      
      console.log('[AlbumStore] 点赞照片成功', photoId);
    } catch (err) {
      handleError(err);
      throw err;
    }
  }
  
  /**
   * 批量删除照片
   */
  async function batchDeletePhotos(photoIds: string[]): Promise<void> {
    loading.value = true;
    error.value = null;
    
    try {
      const isOnline = await ApiService.isOnline();
      
      if (isOnline) {
        // 通过API批量删除
        await Promise.all(
          photoIds.map(id => ApiService.delete(`/api/album/photos/${id}`))
        );
      }
      
      // 过滤掉要删除的照片
      photos.value = photos.value.filter(p => !photoIds.includes(p.id));
      
      // 保存到本地存储
      await StorageService.save(STORAGE_KEYS.PHOTOS, photos.value, false);
      
      uni.showToast({
        title: `删除了 ${photoIds.length} 张照片`,
        icon: 'success'
      });
    } catch (err) {
      error.value = '批量删除照片失败';
      handleError(err);
      throw err;
    } finally {
      loading.value = false;
    }
  }
  
  /**
   * 根据 ID 获取照片
   */
  function getPhotoById(photoId: string): Photo | undefined {
    return photos.value.find(p => p.id === photoId);
  }
  
  /**
   * 清空所有数据
   */
  async function clearAll(): Promise<void> {
    try {
      photos.value = [];
      error.value = null;
      
      await StorageService.remove(STORAGE_KEYS.PHOTOS);
      
      console.log('[AlbumStore] 清空所有数据成功');
    } catch (err) {
      handleError(err);
      throw err;
    }
  }

  // ==================== Return ====================
  
  return {
    // State
    photos,
    loading,
    error,
    
    // Getters
    getPhotosByTag,
    getPhotosByDate,
    getPhotosByPetId,
    photoCount,
    totalLikes,
    
    // Actions
    loadPhotos,
    addPhoto,
    uploadPhotoFile,
    updatePhoto,
    deletePhoto,
    likePhoto,
    batchDeletePhotos,
    getPhotoById,
    clearAll
  };
});