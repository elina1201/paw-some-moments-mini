# 项目优化实施任务列表

## 任务概述

本任务列表将优化工作分为 5 个主要阶段，每个阶段包含具体的实施步骤。任务按照依赖关系排序，确保平滑的渐进式重构。

---

## Phase 1: 基础设施搭建

### 1. 创建 TypeScript 类型定义

- [ ] 1.1 创建类型定义文件
  - 在 `src/types/index.ts` 中定义所有数据模型接口
  - 包括 PetInfo, BaseRecord, FeedingRecord, WalkingRecord 等
  - 定义 RecordType 联合类型和 Statistics 接口
  - _Requirements: 7.2_

- [ ] 1.2 创建常量定义文件
  - 在 `src/constants/index.ts` 中定义所有常量
  - 包括 STORAGE_KEYS, ERROR_CODES, RECORD_TYPES 等
  - 替换代码中的魔法数字和字符串
  - _Requirements: 8.4_

### 2. 实现增强的 Storage Service

- [ ] 2.1 创建数据验证器
  - 在 `src/services/validator.ts` 中实现验证逻辑
  - 实现 validatePetInfo, validateRecord, validateHealthData 方法
  - 使用 schema 验证数据结构
  - _Requirements: 3.1, 7.1, 7.3_

- [ ] 2.2 实现 Storage Service
  - 在 `src/services/storage.service.ts` 中实现存储服务
  - 实现 save, load, remove, clear 方法
  - 集成数据验证器
  - 添加错误处理和日志记录
  - _Requirements: 3.2, 3.3, 6.1, 6.2_

- [ ] 2.3 实现数据备份和恢复功能
  - 在 Storage Service 中添加 backup 和 restore 方法
  - 实现数据导出为 JSON 格式
  - 实现从备份恢复数据
  - _Requirements: 3.3, 3.4_

### 3. 创建 Pinia Stores

- [ ] 3.1 创建 Pet Store
  - 在 `src/stores/pet.ts` 中创建宠物信息 store
  - 实现 state: currentPet, pets, loading, error
  - 实现 actions: loadPets, setCurrentPet, updatePet, addPet, deletePet
  - 实现 getters: currentPetAge, currentPetStats
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 3.2 创建 Record Store
  - 在 `src/stores/record.ts` 中创建活动记录 store
  - 实现 state: records, loading, error
  - 实现 actions: loadRecords, addRecord, updateRecord, deleteRecord
  - 实现 getters: getRecordsByType, getRecordsByDate
  - 实现 getStatistics 方法用于统计数据
  - _Requirements: 1.1, 1.2, 1.4, 10.1, 10.2_

- [ ] 3.3 创建 Health Store
  - 在 `src/stores/health.ts` 中创建健康档案 store
  - 实现 state: vaccines, weights, medicals, loading, error
  - 实现 actions: loadHealthData, addVaccine, addWeight, addMedical
  - 实现 getters: overdueVaccines, weightTrend
  - _Requirements: 1.1, 1.2_

- [ ] 3.4 创建 Album Store
  - 在 `src/stores/album.ts` 中创建相册 store
  - 实现 state: photos, loading, error
  - 实现 actions: loadPhotos, addPhoto, updatePhoto, deletePhoto
  - 实现 getters: getPhotosByTag, getPhotosByDate
  - _Requirements: 1.1, 1.2_

### 4. 创建错误处理系统

- [ ] 4.1 实现错误处理工具
  - 在 `src/utils/error-handler.ts` 中创建错误处理类
  - 定义 AppError 类和 ErrorCodes 常量
  - 实现 handleError 全局错误处理函数
  - 实现 setupErrorHandler 初始化错误监听
  - _Requirements: 6.1, 6.2, 6.3, 6.5_

- [ ] 4.2 集成错误处理到 Stores
  - 在所有 store actions 中添加 try-catch
  - 使用 handleError 处理错误
  - 更新 error state
  - _Requirements: 6.2, 6.3_

---

## Phase 2: 可复用组件开发

### 5. 创建基础 UI 组件

- [ ] 5.1 创建 LoadingOverlay 组件
  - 在 `src/components/LoadingOverlay.vue` 中创建加载遮罩
  - 支持自定义加载文本
  - 支持显示/隐藏动画
  - _Requirements: 4.2_

- [ ] 5.2 创建 EmptyState 组件
  - 在 `src/components/EmptyState.vue` 中创建空状态组件
  - 支持自定义图标和文本
  - 支持自定义操作按钮
  - _Requirements: 4.3_

- [ ] 5.3 创建 ErrorMessage 组件
  - 在 `src/components/ErrorMessage.vue` 中创建错误提示组件
  - 支持不同类型的错误样式
  - 支持重试操作
  - _Requirements: 4.3_

### 6. 创建记录相关组件

- [ ] 6.1 创建 RecordDialog 组件
  - 在 `src/components/RecordDialog.vue` 中创建通用记录对话框
  - 支持动态表单字段配置
  - 支持表单验证
  - 支持编辑和新增模式
  - _Requirements: 2.3, 4.4_

- [ ] 6.2 创建 RecordList 组件
  - 在 `src/components/RecordList.vue` 中创建记录列表组件
  - 支持不同类型记录的展示
  - 支持编辑和删除操作
  - 支持空状态展示
  - 支持加载更多
  - _Requirements: 2.4, 5.1_

- [ ] 6.3 创建 StatisticsCard 组件
  - 在 `src/components/StatisticsCard.vue` 中创建统计卡片
  - 支持显示数值和标签
  - 支持趋势指示器
  - 支持自定义样式
  - _Requirements: 10.1, 10.2_

### 7. 创建表单相关组件

- [ ] 7.1 创建 FormInput 组件
  - 在 `src/components/FormInput.vue` 中创建表单输入组件
  - 支持不同输入类型（text, number, textarea）
  - 支持验证和错误提示
  - 支持必填标识
  - _Requirements: 4.4, 7.1_

- [ ] 7.2 创建 FormDatePicker 组件
  - 在 `src/components/FormDatePicker.vue` 中创建日期选择器
  - 支持日期范围限制
  - 支持默认值
  - _Requirements: 4.4_

- [ ] 7.3 创建 TagSelector 组件
  - 在 `src/components/TagSelector.vue` 中创建标签选择器
  - 支持多选
  - 支持最大选择数量限制
  - 支持自定义标签样式
  - _Requirements: 4.4_

---

## Phase 3: Composables 逻辑复用

### 8. 创建数据管理 Composables

- [ ] 8.1 创建 useRecordForm composable
  - 在 `src/composables/useRecordForm.ts` 中创建表单逻辑
  - 实现表单数据管理
  - 实现表单验证
  - 实现表单提交
  - _Requirements: 2.2, 4.4, 7.1_

- [ ] 8.2 创建 useStatistics composable
  - 在 `src/composables/useStatistics.ts` 中创建统计逻辑
  - 实现今日、本周、本月统计
  - 实现趋势计算
  - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [ ] 8.3 创建 usePagination composable
  - 在 `src/composables/usePagination.ts` 中创建分页逻辑
  - 实现分页数据管理
  - 实现加载更多
  - 实现刷新
  - _Requirements: 5.1_

### 9. 创建 UI 交互 Composables

- [ ] 9.1 创建 useImageUpload composable
  - 在 `src/composables/useImageUpload.ts` 中创建图片上传逻辑
  - 实现图片选择
  - 实现图片压缩
  - 实现大小验证
  - 实现上传进度
  - _Requirements: 5.3, 5.5_

- [ ] 9.2 创建 useConfirm composable
  - 在 `src/composables/useConfirm.ts` 中创建确认对话框逻辑
  - 实现确认提示
  - 实现取消操作
  - _Requirements: 4.3_

- [ ] 9.3 创建 useToast composable
  - 在 `src/composables/useToast.ts` 中创建提示逻辑
  - 实现成功、错误、警告提示
  - 实现自定义持续时间
  - _Requirements: 4.1, 4.3_

---

## Phase 4: 页面重构和功能完善

### 10. 重构首页

- [ ] 10.1 重构 index 页面使用 Stores
  - 更新 `src/pages/index/index.vue` 使用 Pet Store
  - 更新 `src/pages/index/index.vue` 使用 Record Store
  - 移除本地数据管理代码
  - 添加加载状态和错误处理
  - _Requirements: 1.3, 4.2, 4.3_

- [ ] 10.2 优化 PetCard 组件
  - 更新 `src/components/PetCard.vue` 使用 TypeScript
  - 添加加载状态
  - 优化样式和动画
  - _Requirements: 2.1, 5.2_

- [ ] 10.3 优化 QuickActions 组件
  - 更新 `src/components/QuickActions.vue` 使用 TypeScript
  - 添加权限控制
  - 优化导航逻辑
  - _Requirements: 2.1_

- [ ] 10.4 优化 RecentActivities 组件
  - 更新 `src/components/RecentActivities.vue` 使用 RecordList
  - 修复未使用变量警告
  - 添加分页加载
  - _Requirements: 2.1, 2.4, 5.1, 8.1_

### 11. 重构喂食和散步页面

- [ ] 11.1 重构 feeding 页面
  - 更新 `src/pages/index/feeding.vue` 使用 Record Store
  - 使用 RecordDialog 组件替换自定义对话框
  - 使用 RecordList 组件替换自定义列表
  - 使用 useRecordForm 和 useStatistics composables
  - 添加数据持久化
  - _Requirements: 1.3, 2.2, 2.3, 2.4, 3.2_

- [ ] 11.2 重构 walking 页面
  - 更新 `src/pages/index/walking.vue` 使用 Record Store
  - 使用 RecordDialog 和 RecordList 组件
  - 使用 useRecordForm 和 useStatistics composables
  - 优化计时器逻辑
  - 添加数据持久化
  - _Requirements: 1.3, 2.2, 2.3, 2.4, 3.2_

### 12. 重构健康页面

- [ ] 12.1 重构 health 页面
  - 更新 `src/pages/health/index.vue` 使用 Health Store
  - 使用 RecordDialog 组件添加记录
  - 使用 RecordList 组件展示记录
  - 添加加载状态和错误处理
  - _Requirements: 1.3, 2.2, 2.3, 2.4, 4.2_

- [ ] 12.2 添加体重趋势图表
  - 集成图表库（如 uCharts）
  - 在体重标签页添加趋势图
  - 实现数据可视化
  - _Requirements: 10.5_

### 13. 重构相册页面

- [ ] 13.1 重构 album 页面
  - 更新 `src/pages/album/index.vue` 使用 Album Store
  - 使用 useImageUpload composable
  - 添加图片压缩和验证
  - 实现图片懒加载
  - _Requirements: 1.3, 5.3, 5.4_

- [ ] 13.2 优化相册性能
  - 实现虚拟滚动或分页加载
  - 优化图片加载策略
  - 添加缓存机制
  - _Requirements: 5.1, 5.3_

### 14. 重构个人资料页面

- [ ] 14.1 重构 profile 页面
  - 更新 `src/pages/profile/index.vue` 使用 Pet Store
  - 添加加载状态
  - 优化数据同步
  - _Requirements: 1.3, 4.2_

- [ ] 14.2 重构 profile/edit 页面
  - 更新 `src/pages/profile/edit.vue` 使用 Pet Store
  - 使用 FormInput, FormDatePicker, TagSelector 组件
  - 使用 useImageUpload composable
  - 添加表单验证
  - 优化保存逻辑
  - _Requirements: 1.3, 2.2, 4.4, 7.1_

### 15. 实现缺失功能

- [ ] 15.1 创建洗澡记录页面
  - 在 `src/pages/index/bath.vue` 中创建洗澡记录页面
  - 复用 RecordDialog 和 RecordList 组件
  - 使用 Record Store
  - _Requirements: 9.1_

- [ ] 15.2 创建美容记录页面
  - 在 `src/pages/index/grooming.vue` 中创建美容记录页面
  - 复用 RecordDialog 和 RecordList 组件
  - 使用 Record Store
  - _Requirements: 9.2_

- [ ] 15.3 创建训练记录页面
  - 在 `src/pages/index/training.vue` 中创建训练记录页面
  - 复用 RecordDialog 和 RecordList 组件
  - 使用 Record Store
  - _Requirements: 9.3_

- [ ] 15.4 更新 more 页面导航
  - 更新 `src/pages/index/more.vue` 的导航逻辑
  - 连接到新创建的页面
  - 连接到健康页面的相应标签
  - _Requirements: 9.4, 9.5_

### 16. 创建数据统计页面

- [ ] 16.1 创建统计页面
  - 在 `src/pages/index/statistics.vue` 中创建统计页面
  - 使用 StatisticsCard 组件展示统计数据
  - 使用 useStatistics composable
  - 添加图表展示
  - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [ ] 16.2 添加活动趋势图表
  - 集成图表库
  - 实现本周、本月活动趋势图
  - 实现数据对比
  - _Requirements: 10.2_

---

## Phase 5: 优化和完善

### 17. 性能优化

- [ ] 17.1 优化图片加载
  - 实现图片懒加载
  - 实现图片预加载
  - 添加图片缓存
  - _Requirements: 5.3, 5.4_

- [ ] 17.2 优化列表渲染
  - 对长列表实现虚拟滚动
  - 优化列表项渲染
  - 添加防抖和节流
  - _Requirements: 5.1, 5.2_

- [ ] 17.3 优化数据存储
  - 实现数据压缩
  - 定期清理过期数据
  - 优化批量操作
  - _Requirements: 5.4_

### 18. 代码质量提升

- [ ] 18.1 移除未使用的代码
  - 移除未使用的变量和导入
  - 移除注释掉的代码
  - 清理调试代码
  - _Requirements: 8.1_

- [ ] 18.2 添加代码注释
  - 为所有函数添加 JSDoc 注释
  - 为复杂逻辑添加说明注释
  - 更新 README 文档
  - _Requirements: 8.2_

- [ ] 18.3 统一代码风格
  - 统一命名规范
  - 统一代码格式
  - 提取魔法数字为常量
  - _Requirements: 8.3, 8.4_

### 19. 用户体验优化

- [ ] 19.1 添加页面过渡动画
  - 添加页面切换动画
  - 添加列表项动画
  - 优化交互反馈
  - _Requirements: 4.1_

- [ ] 19.2 优化加载体验
  - 添加骨架屏
  - 优化加载提示
  - 实现预加载
  - _Requirements: 4.2_

- [ ] 19.3 优化错误提示
  - 统一错误提示样式
  - 提供恢复建议
  - 添加重试机制
  - _Requirements: 4.3, 6.3_

### 20. 数据迁移和兼容性

- [ ] 20.1 实现数据迁移工具
  - 在 `src/utils/migration.ts` 中创建迁移工具
  - 实现旧数据格式检测
  - 实现数据格式转换
  - 实现自动迁移
  - _Requirements: 3.4_

- [ ] 20.2 测试数据迁移
  - 测试从旧版本迁移数据
  - 验证数据完整性
  - 处理边界情况
  - _Requirements: 3.4, 3.5_

---

## 可选任务（标记为 *）

### 21. 测试覆盖

- [ ]* 21.1 编写 Store 单元测试
  - 为所有 Store 编写单元测试
  - 测试 actions 和 getters
  - 测试错误处理
  - _Requirements: 6.1_

- [ ]* 21.2 编写组件测试
  - 为可复用组件编写测试
  - 测试 Props 和 Events
  - 测试边界情况
  - _Requirements: 2.1_

- [ ]* 21.3 编写 Composables 测试
  - 为 Composables 编写单元测试
  - 测试逻辑正确性
  - 测试边界情况
  - _Requirements: 2.2_

### 22. 高级功能

- [ ]* 22.1 实现数据导出功能
  - 支持导出为 JSON 格式
  - 支持导出为 CSV 格式
  - 支持分享导出文件
  - _Requirements: 3.3_

- [ ]* 22.2 实现数据导入功能
  - 支持从 JSON 导入
  - 支持从 CSV 导入
  - 验证导入数据
  - _Requirements: 3.4_

- [ ]* 22.3 实现云端同步
  - 集成云存储服务
  - 实现数据上传
  - 实现数据下载
  - 实现冲突解决
  - _Requirements: 1.2_

---

## 任务执行说明

1. **按顺序执行**: 任务按照依赖关系排序，建议按顺序执行
2. **可选任务**: 标记 * 的任务为可选，可根据时间和需求决定是否实施
3. **测试验证**: 每完成一个任务，应进行功能测试验证
4. **代码审查**: 重要任务完成后应进行代码审查
5. **文档更新**: 完成功能后及时更新相关文档

## 预估工作量

- Phase 1: 3-4 天
- Phase 2: 2-3 天
- Phase 3: 2 天
- Phase 4: 5-6 天
- Phase 5: 2-3 天
- 可选任务: 3-5 天

**总计**: 约 14-18 个工作日（不含可选任务）
