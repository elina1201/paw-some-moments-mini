# 项目优化设计文档

## Overview

本设计文档描述了 Paw-some Moments 宠物管理小程序的全面优化方案。优化将分为多个模块进行，包括状态管理重构、组件化改造、数据层增强、用户体验提升和性能优化。设计遵循 Vue 3 和 uniapp 最佳实践，确保代码的可维护性、可扩展性和性能。

## Architecture

### 整体架构图

```
┌─────────────────────────────────────────────────────────┐
│                      Presentation Layer                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │  Pages   │  │Components│  │Composables│  │ Utils   │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    State Management Layer                │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Pinia Stores                        │   │
│  │  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────────┐    │   │
│  │  │ Pet  │  │Record│  │Album │  │  Health  │    │   │
│  │  │Store │  │Store │  │Store │  │  Store   │    │   │
│  │  └──────┘  └──────┘  └──────┘  └──────────┘    │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                      Data Layer                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Storage Service                        │   │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────┐  │   │
│  │  │  Validator │  │   Cache    │  │  Backup  │  │   │
│  │  └────────────┘  └────────────┘  └──────────┘  │   │
│  └──────────────────────────────────────────────────┘   │
│                            │                             │
│                            ▼                             │
│                   uni.storage (Local Storage)            │
└─────────────────────────────────────────────────────────┘
```

### 模块划分

1. **Presentation Layer (展示层)**
   - Pages: 页面组件
   - Components: 可复用 UI 组件
   - Composables: 可复用逻辑钩子
   - Utils: 工具函数

2. **State Management Layer (状态管理层)**
   - Pinia Stores: 集中式状态管理
   - 响应式数据流
   - 统一的数据操作 API

3. **Data Layer (数据层)**
   - Storage Service: 数据持久化服务
   - Validator: 数据验证
   - Cache: 缓存管理
   - Backup: 数据备份

## Components and Interfaces

### 1. Pinia Store 设计

#### Pet Store (宠物信息管理)

```typescript
// stores/pet.ts
interface PetInfo {
  id: string;
  name: string;
  avatar: string;
  breed: string;
  gender: '公' | '母';
  birthday: string;
  weight: string;
  adoptDate: string;
  personality: string[];
  location: string;
  status: '健康' | '生病' | '恢复中';
}

interface PetState {
  currentPet: PetInfo | null;
  pets: PetInfo[];
  loading: boolean;
  error: string | null;
}

interface PetActions {
  // 加载宠物信息
  loadPets(): Promise<void>;
  
  // 设置当前宠物
  setCurrentPet(petId: string): void;
  
  // 更新宠物信息
  updatePet(petId: string, data: Partial<PetInfo>): Promise<void>;
  
  // 添加新宠物
  addPet(pet: Omit<PetInfo, 'id'>): Promise<void>;
  
  // 删除宠物
  deletePet(petId: string): Promise<void>;
}
```

#### Record Store (活动记录管理)

```typescript
// stores/record.ts
interface BaseRecord {
  id: string;
  petId: string;
  type: 'feeding' | 'walking' | 'bath' | 'grooming' | 'training';
  date: string;
  time: string;
  note?: string;
}

interface FeedingRecord extends BaseRecord {
  type: 'feeding';
  foodType: string;
  amount: number; // 克
}

interface WalkingRecord extends BaseRecord {
  type: 'walking';
  duration: number; // 分钟
  distance: number; // 公里
  location: string;
}

interface RecordState {
  records: BaseRecord[];
  loading: boolean;
  error: string | null;
}

interface RecordActions {
  // 加载记录
  loadRecords(petId: string, type?: string): Promise<void>;
  
  // 添加记录
  addRecord(record: Omit<BaseRecord, 'id'>): Promise<void>;
  
  // 更新记录
  updateRecord(recordId: string, data: Partial<BaseRecord>): Promise<void>;
  
  // 删除记录
  deleteRecord(recordId: string): Promise<void>;
  
  // 获取统计数据
  getStatistics(petId: string, type: string, period: 'day' | 'week' | 'month'): any;
}
```

#### Health Store (健康档案管理)

```typescript
// stores/health.ts
interface VaccineRecord {
  id: string;
  petId: string;
  name: string;
  date: string;
  nextDue: string;
  status: 'completed' | 'due_soon' | 'overdue';
  clinic?: string;
  doctor?: string;
}

interface WeightRecord {
  id: string;
  petId: string;
  date: string;
  weight: number;
}

interface MedicalRecord {
  id: string;
  petId: string;
  date: string;
  type: string;
  doctor: string;
  clinic: string;
  notes: string;
  status: 'normal' | 'treated';
}

interface HealthState {
  vaccines: VaccineRecord[];
  weights: WeightRecord[];
  medicals: MedicalRecord[];
  loading: boolean;
  error: string | null;
}
```

#### Album Store (相册管理)

```typescript
// stores/album.ts
interface Photo {
  id: string;
  petId: string;
  url: string;
  date: string;
  tags: string[];
  likes: number;
  description: string;
}

interface AlbumState {
  photos: Photo[];
  loading: boolean;
  error: string | null;
}
```

### 2. Storage Service 设计

```typescript
// services/storage.service.ts
interface StorageService {
  // 保存数据（带验证）
  save<T>(key: string, data: T, schema?: any): Promise<boolean>;
  
  // 读取数据（带验证）
  load<T>(key: string, defaultValue?: T, schema?: any): Promise<T>;
  
  // 删除数据
  remove(key: string): Promise<boolean>;
  
  // 清空所有数据
  clear(): Promise<boolean>;
  
  // 备份数据
  backup(): Promise<string>;
  
  // 恢复数据
  restore(backupData: string): Promise<boolean>;
  
  // 获取存储信息
  getInfo(): Promise<any>;
}

// 数据验证器
interface Validator {
  // 验证宠物信息
  validatePetInfo(data: any): { valid: boolean; errors: string[] };
  
  // 验证记录数据
  validateRecord(data: any): { valid: boolean; errors: string[] };
  
  // 验证健康数据
  validateHealthData(data: any): { valid: boolean; errors: string[] };
}
```

### 3. 可复用组件设计

#### RecordDialog (记录对话框组件)

```vue
<!-- components/RecordDialog.vue -->
<template>
  <uni-popup ref="popup" type="center">
    <view class="dialog-content">
      <text class="dialog-title">{{ title }}</text>
      
      <!-- 动态表单字段 -->
      <view v-for="field in fields" :key="field.name" class="form-item">
        <text class="form-label">{{ field.label }}</text>
        <input 
          v-if="field.type === 'text' || field.type === 'number'"
          v-model="formData[field.name]"
          :type="field.type"
          :placeholder="field.placeholder"
        />
        <textarea 
          v-else-if="field.type === 'textarea'"
          v-model="formData[field.name]"
          :placeholder="field.placeholder"
        />
      </view>
      
      <view class="dialog-actions">
        <button @tap="onCancel">取消</button>
        <button @tap="onConfirm">确定</button>
      </view>
    </view>
  </uni-popup>
</template>

<script setup>
interface Field {
  name: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'date';
  placeholder?: string;
  required?: boolean;
  validator?: (value: any) => boolean;
}

interface Props {
  title: string;
  fields: Field[];
  initialData?: Record<string, any>;
}

interface Emits {
  (e: 'confirm', data: Record<string, any>): void;
  (e: 'cancel'): void;
}
</script>
```

#### RecordList (记录列表组件)

```vue
<!-- components/RecordList.vue -->
<template>
  <view class="record-list">
    <view 
      v-for="record in records" 
      :key="record.id" 
      class="record-item"
      @tap="onItemClick(record)"
    >
      <view class="record-icon" :class="getIconClass(record.type)">
        <image :src="getIcon(record.type)" />
      </view>
      
      <view class="record-content">
        <text class="record-title">{{ record.title }}</text>
        <text class="record-detail">{{ formatDetail(record) }}</text>
        <text class="record-time">{{ record.time }}</text>
      </view>
      
      <view class="record-actions">
        <button @tap.stop="onEdit(record)">编辑</button>
        <button @tap.stop="onDelete(record)">删除</button>
      </view>
    </view>
    
    <!-- 空状态 -->
    <view v-if="records.length === 0" class="empty-state">
      <image src="/static/images/empty.png" />
      <text>暂无记录</text>
    </view>
    
    <!-- 加载更多 -->
    <view v-if="hasMore" class="load-more" @tap="onLoadMore">
      <text>{{ loading ? '加载中...' : '加载更多' }}</text>
    </view>
  </view>
</template>

<script setup>
interface Record {
  id: string;
  type: string;
  title: string;
  time: string;
  [key: string]: any;
}

interface Props {
  records: Record[];
  loading?: boolean;
  hasMore?: boolean;
}

interface Emits {
  (e: 'item-click', record: Record): void;
  (e: 'edit', record: Record): void;
  (e: 'delete', record: Record): void;
  (e: 'load-more'): void;
}
</script>
```

#### LoadingOverlay (加载遮罩组件)

```vue
<!-- components/LoadingOverlay.vue -->
<template>
  <view v-if="visible" class="loading-overlay">
    <view class="loading-content">
      <view class="spinner"></view>
      <text class="loading-text">{{ text }}</text>
    </view>
  </view>
</template>

<script setup>
interface Props {
  visible: boolean;
  text?: string;
}
</script>
```

### 4. Composables 设计

#### useRecordForm (记录表单逻辑)

```typescript
// composables/useRecordForm.ts
export function useRecordForm(type: string) {
  const formData = ref({});
  const errors = ref<Record<string, string>>({});
  const loading = ref(false);
  
  // 验证表单
  const validate = () => {
    errors.value = {};
    // 验证逻辑
    return Object.keys(errors.value).length === 0;
  };
  
  // 提交表单
  const submit = async () => {
    if (!validate()) return false;
    
    loading.value = true;
    try {
      // 提交逻辑
      return true;
    } catch (error) {
      console.error('提交失败:', error);
      return false;
    } finally {
      loading.value = false;
    }
  };
  
  // 重置表单
  const reset = () => {
    formData.value = {};
    errors.value = {};
  };
  
  return {
    formData,
    errors,
    loading,
    validate,
    submit,
    reset
  };
}
```

#### useStatistics (统计数据逻辑)

```typescript
// composables/useStatistics.ts
export function useStatistics(petId: string, type: string) {
  const recordStore = useRecordStore();
  
  // 今日统计
  const todayStats = computed(() => {
    return recordStore.getStatistics(petId, type, 'day');
  });
  
  // 本周统计
  const weeklyStats = computed(() => {
    return recordStore.getStatistics(petId, type, 'week');
  });
  
  // 本月统计
  const monthlyStats = computed(() => {
    return recordStore.getStatistics(petId, type, 'month');
  });
  
  return {
    todayStats,
    weeklyStats,
    monthlyStats
  };
}
```

#### useImageUpload (图片上传逻辑)

```typescript
// composables/useImageUpload.ts
export function useImageUpload(options = {}) {
  const maxSize = options.maxSize || 2 * 1024 * 1024; // 2MB
  const compress = options.compress !== false;
  
  const uploading = ref(false);
  const progress = ref(0);
  
  // 选择图片
  const chooseImage = async () => {
    return new Promise((resolve, reject) => {
      uni.chooseImage({
        count: 1,
        sizeType: compress ? ['compressed'] : ['original'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          
          // 检查文件大小
          uni.getFileInfo({
            filePath: tempFilePath,
            success: (info) => {
              if (info.size > maxSize) {
                uni.showToast({
                  title: '图片大小不能超过2MB',
                  icon: 'none'
                });
                reject(new Error('文件过大'));
              } else {
                resolve(tempFilePath);
              }
            },
            fail: reject
          });
        },
        fail: reject
      });
    });
  };
  
  // 上传图片
  const upload = async (filePath: string) => {
    uploading.value = true;
    progress.value = 0;
    
    try {
      // 这里可以实现云存储上传
      // 目前直接返回本地路径
      return filePath;
    } finally {
      uploading.value = false;
    }
  };
  
  return {
    uploading,
    progress,
    chooseImage,
    upload
  };
}
```

## Data Models

### TypeScript 接口定义

```typescript
// types/index.ts

// 宠物信息
export interface PetInfo {
  id: string;
  name: string;
  avatar: string;
  breed: string;
  gender: '公' | '母';
  birthday: string;
  weight: string;
  adoptDate: string;
  personality: string[];
  location: string;
  status: '健康' | '生病' | '恢复中';
  createdAt: string;
  updatedAt: string;
}

// 基础记录
export interface BaseRecord {
  id: string;
  petId: string;
  type: RecordType;
  date: string;
  time: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

// 记录类型
export type RecordType = 
  | 'feeding' 
  | 'walking' 
  | 'bath' 
  | 'grooming' 
  | 'training'
  | 'play';

// 喂食记录
export interface FeedingRecord extends BaseRecord {
  type: 'feeding';
  foodType: string;
  amount: number;
}

// 散步记录
export interface WalkingRecord extends BaseRecord {
  type: 'walking';
  duration: number;
  distance: number;
  location: string;
}

// 健康记录
export interface VaccineRecord {
  id: string;
  petId: string;
  name: string;
  date: string;
  nextDue: string;
  status: 'completed' | 'due_soon' | 'overdue';
  clinic?: string;
  doctor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WeightRecord {
  id: string;
  petId: string;
  date: string;
  weight: number;
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  petId: string;
  date: string;
  type: string;
  doctor: string;
  clinic: string;
  notes: string;
  status: 'normal' | 'treated';
  createdAt: string;
  updatedAt: string;
}

// 相册照片
export interface Photo {
  id: string;
  petId: string;
  url: string;
  date: string;
  tags: string[];
  likes: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// 统计数据
export interface Statistics {
  total: number;
  today: number;
  week: number;
  month: number;
  average: number;
  trend: 'up' | 'down' | 'stable';
}
```

## Error Handling

### 错误处理策略

```typescript
// utils/error-handler.ts

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ErrorCodes = {
  // 数据相关
  DATA_NOT_FOUND: 'DATA_NOT_FOUND',
  DATA_INVALID: 'DATA_INVALID',
  DATA_SAVE_FAILED: 'DATA_SAVE_FAILED',
  
  // 网络相关
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
  
  // 权限相关
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  
  // 业务相关
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  OPERATION_FAILED: 'OPERATION_FAILED'
};

export function handleError(error: any) {
  console.error('Error:', error);
  
  let message = '操作失败，请重试';
  
  if (error instanceof AppError) {
    message = error.message;
  } else if (error.errMsg) {
    // uni-app 错误
    message = error.errMsg;
  }
  
  uni.showToast({
    title: message,
    icon: 'none',
    duration: 2000
  });
}

// 全局错误处理
export function setupErrorHandler() {
  // 捕获未处理的 Promise 错误
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    handleError(event.reason);
  });
}
```

## Testing Strategy

### 测试方案

1. **单元测试**
   - Store 的 actions 和 getters
   - Composables 的逻辑函数
   - Utils 工具函数
   - 数据验证器

2. **组件测试**
   - 可复用组件的渲染和交互
   - Props 和 Events 的正确性
   - 边界情况处理

3. **集成测试**
   - Store 与 Storage Service 的集成
   - 页面与 Store 的数据流
   - 完整的用户操作流程

4. **E2E 测试**
   - 关键用户路径
   - 数据持久化
   - 跨页面导航

### 测试工具

- Vitest: 单元测试和组件测试
- @vue/test-utils: Vue 组件测试
- uni-automator: E2E 测试

## Performance Optimization

### 性能优化策略

1. **图片优化**
   - 上传前压缩图片
   - 使用懒加载
   - 缓存已加载的图片
   - 限制图片大小（2MB）

2. **列表优化**
   - 虚拟滚动（长列表）
   - 分页加载
   - 防抖和节流

3. **数据优化**
   - 计算属性缓存
   - 避免不必要的响应式
   - 使用 shallowRef 和 shallowReactive

4. **渲染优化**
   - v-show vs v-if 的合理使用
   - key 的正确使用
   - 组件懒加载

5. **存储优化**
   - 数据压缩
   - 定期清理过期数据
   - 批量操作

## Migration Plan

### 迁移步骤

1. **Phase 1: 基础设施**
   - 创建 Pinia stores
   - 实现 Storage Service
   - 定义 TypeScript 类型

2. **Phase 2: 组件化**
   - 提取可复用组件
   - 创建 Composables
   - 重构现有页面

3. **Phase 3: 数据迁移**
   - 将现有数据迁移到新的 Store
   - 更新所有页面使用 Store
   - 移除旧的数据管理代码

4. **Phase 4: 功能完善**
   - 实现缺失的功能
   - 添加数据统计
   - 优化用户体验

5. **Phase 5: 测试和优化**
   - 编写测试
   - 性能优化
   - Bug 修复

### 向后兼容

- 保留旧的 storage key，自动迁移数据
- 提供数据格式转换函数
- 渐进式重构，不影响现有功能
