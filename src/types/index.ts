/**
 * 宠物管理小程序 - 类型定义
 * 
 * 本文件定义了应用中使用的所有数据模型接口和类型
 */

// ==================== 基础类型 ====================

/**
 * 记录类型枚举
 */
export type RecordType = 
  | 'feeding'    // 喂食
  | 'walking'    // 散步
  | 'bath'       // 洗澡
  | 'grooming'   // 美容
  | 'training'   // 训练
  | 'play';      // 玩耍

/**
 * 宠物性别
 */
export type Gender = '公' | '母';

/**
 * 宠物健康状态
 */
export type HealthStatus = '健康' | '生病' | '恢复中';

/**
 * 疫苗状态
 */
export type VaccineStatus = 'completed' | 'due_soon' | 'overdue';

/**
 * 医疗记录状态
 */
export type MedicalStatus = 'normal' | 'treated';

/**
 * 趋势方向
 */
export type TrendDirection = 'up' | 'down' | 'stable';

/**
 * 统计周期
 */
export type StatisticsPeriod = 'day' | 'week' | 'month' | 'year';

// ==================== 宠物信息 ====================

/**
 * 宠物信息接口
 */
export interface PetInfo {
  /** 宠物唯一标识 */
  id: string;
  
  /** 宠物名称 */
  name: string;
  
  /** 头像 URL */
  avatar: string;
  
  /** 品种 */
  breed: string;
  
  /** 性别 */
  gender: Gender;
  
  /** 生日 (YYYY-MM-DD) */
  birthday: string;
  
  /** 体重 (kg) */
  weight: string;
  
  /** 领养日期 (YYYY-MM-DD) */
  adoptDate: string;
  
  /** 性格标签 */
  personality: string[];
  
  /** 所在位置 */
  location: string;
  
  /** 健康状态 */
  status: HealthStatus;
  
  /** 创建时间 */
  createdAt: string;
  
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 创建宠物信息的输入类型（不包含自动生成的字段）
 */
export type CreatePetInput = Omit<PetInfo, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * 更新宠物信息的输入类型（所有字段可选）
 */
export type UpdatePetInput = Partial<Omit<PetInfo, 'id' | 'createdAt' | 'updatedAt'>>;

// ==================== 活动记录 ====================

/**
 * 基础记录接口
 */
export interface BaseRecord {
  /** 记录唯一标识 */
  id: string;
  
  /** 关联的宠物 ID */
  petId: string;
  
  /** 记录类型 */
  type: RecordType;
  
  /** 日期 (YYYY-MM-DD) */
  date: string;
  
  /** 时间 (HH:mm) */
  time: string;
  
  /** 备注 */
  note?: string;
  
  /** 创建时间 */
  createdAt: string;
  
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 喂食记录接口
 */
export interface FeedingRecord extends BaseRecord {
  type: 'feeding';
  
  /** 食物类型 */
  foodType: string;
  
  /** 食物重量 (克) */
  amount: number;
}

/**
 * 散步记录接口
 */
export interface WalkingRecord extends BaseRecord {
  type: 'walking';
  
  /** 散步时长 (分钟) */
  duration: number;
  
  /** 散步距离 (公里) */
  distance: number;
  
  /** 散步地点 */
  location: string;
}

/**
 * 洗澡记录接口
 */
export interface BathRecord extends BaseRecord {
  type: 'bath';
  
  /** 洗澡地点 */
  location?: string;
  
  /** 费用 (元) */
  cost?: number;
}

/**
 * 美容记录接口
 */
export interface GroomingRecord extends BaseRecord {
  type: 'grooming';
  
  /** 美容项目 */
  services: string[];
  
  /** 美容店 */
  shop?: string;
  
  /** 费用 (元) */
  cost?: number;
}

/**
 * 训练记录接口
 */
export interface TrainingRecord extends BaseRecord {
  type: 'training';
  
  /** 训练项目 */
  skill: string;
  
  /** 训练时长 (分钟) */
  duration: number;
  
  /** 完成度 (0-100) */
  completion: number;
}

/**
 * 玩耍记录接口
 */
export interface PlayRecord extends BaseRecord {
  type: 'play';
  
  /** 玩耍项目 */
  activity: string;
  
  /** 玩耍时长 (分钟) */
  duration: number;
}

/**
 * 所有记录类型的联合类型
 */
export type AnyRecord = 
  | FeedingRecord 
  | WalkingRecord 
  | BathRecord 
  | GroomingRecord 
  | TrainingRecord 
  | PlayRecord;

/**
 * 创建记录的输入类型
 */
export type CreateRecordInput = Omit<AnyRecord, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * 更新记录的输入类型
 */
export type UpdateRecordInput = Partial<Omit<AnyRecord, 'id' | 'petId' | 'type' | 'createdAt' | 'updatedAt'>>;

// ==================== 健康档案 ====================

/**
 * 疫苗记录接口
 */
export interface VaccineRecord {
  /** 记录唯一标识 */
  id: string;
  
  /** 关联的宠物 ID */
  petId: string;
  
  /** 疫苗名称 */
  name: string;
  
  /** 接种日期 (YYYY-MM-DD) */
  date: string;
  
  /** 下次接种日期 (YYYY-MM-DD) */
  nextDue: string;
  
  /** 疫苗状态 */
  status: VaccineStatus;
  
  /** 接种医院 */
  clinic?: string;
  
  /** 接种医生 */
  doctor?: string;
  
  /** 批次号 */
  batchNumber?: string;
  
  /** 备注 */
  note?: string;
  
  /** 创建时间 */
  createdAt: string;
  
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 体重记录接口
 */
export interface WeightRecord {
  /** 记录唯一标识 */
  id: string;
  
  /** 关联的宠物 ID */
  petId: string;
  
  /** 测量日期 (YYYY-MM-DD) */
  date: string;
  
  /** 体重 (kg) */
  weight: number;
  
  /** 备注 */
  note?: string;
  
  /** 创建时间 */
  createdAt: string;
}

/**
 * 医疗记录接口
 */
export interface MedicalRecord {
  /** 记录唯一标识 */
  id: string;
  
  /** 关联的宠物 ID */
  petId: string;
  
  /** 就诊日期 (YYYY-MM-DD) */
  date: string;
  
  /** 就诊类型 */
  type: string;
  
  /** 医生姓名 */
  doctor: string;
  
  /** 医院名称 */
  clinic: string;
  
  /** 诊断说明 */
  notes: string;
  
  /** 处理状态 */
  status: MedicalStatus;
  
  /** 费用 (元) */
  cost?: number;
  
  /** 处方药物 */
  medications?: string[];
  
  /** 创建时间 */
  createdAt: string;
  
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 创建疫苗记录的输入类型
 */
export type CreateVaccineInput = Omit<VaccineRecord, 'id' | 'status' | 'createdAt' | 'updatedAt'>;

/**
 * 创建体重记录的输入类型
 */
export type CreateWeightInput = Omit<WeightRecord, 'id' | 'createdAt'>;

/**
 * 创建医疗记录的输入类型
 */
export type CreateMedicalInput = Omit<MedicalRecord, 'id' | 'createdAt' | 'updatedAt'>;

// ==================== 相册 ====================

/**
 * 照片接口
 */
export interface Photo {
  /** 照片唯一标识 */
  id: string;
  
  /** 关联的宠物 ID */
  petId: string;
  
  /** 照片 URL */
  url: string;
  
  /** 拍摄日期 (YYYY-MM-DD) */
  date: string;
  
  /** 标签 */
  tags: string[];
  
  /** 点赞数 */
  likes: number;
  
  /** 描述 */
  description: string;
  
  /** 创建时间 */
  createdAt: string;
  
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 创建照片的输入类型
 */
export type CreatePhotoInput = Omit<Photo, 'id' | 'likes' | 'createdAt' | 'updatedAt'>;

/**
 * 更新照片的输入类型
 */
export type UpdatePhotoInput = Partial<Omit<Photo, 'id' | 'petId' | 'url' | 'createdAt' | 'updatedAt'>>;

// ==================== 统计数据 ====================

/**
 * 统计数据接口
 */
export interface Statistics {
  /** 总数 */
  total: number;
  
  /** 今日数量 */
  today: number;
  
  /** 本周数量 */
  week: number;
  
  /** 本月数量 */
  month: number;
  
  /** 平均值 */
  average: number;
  
  /** 趋势方向 */
  trend: TrendDirection;
  
  /** 趋势百分比 */
  trendPercentage?: number;
}

/**
 * 喂食统计数据接口
 */
export interface FeedingStatistics extends Statistics {
  /** 总食物量 (克) */
  totalAmount: number;
  
  /** 今日食物量 (克) */
  todayAmount: number;
  
  /** 平均每日食物量 (克) */
  averageDailyAmount: number;
}

/**
 * 散步统计数据接口
 */
export interface WalkingStatistics extends Statistics {
  /** 总时长 (分钟) */
  totalDuration: number;
  
  /** 总距离 (公里) */
  totalDistance: number;
  
  /** 平均时长 (分钟) */
  averageDuration: number;
  
  /** 平均距离 (公里) */
  averageDistance: number;
}

/**
 * 体重趋势数据接口
 */
export interface WeightTrend {
  /** 当前体重 (kg) */
  current: number;
  
  /** 上次体重 (kg) */
  previous: number;
  
  /** 变化量 (kg) */
  change: number;
  
  /** 变化百分比 */
  changePercentage: number;
  
  /** 趋势方向 */
  trend: TrendDirection;
  
  /** 历史记录 */
  history: WeightRecord[];
}

// ==================== 表单相关 ====================

/**
 * 表单字段配置接口
 */
export interface FormField {
  /** 字段名称 */
  name: string;
  
  /** 字段标签 */
  label: string;
  
  /** 字段类型 */
  type: 'text' | 'number' | 'textarea' | 'date' | 'select' | 'tags';
  
  /** 占位符 */
  placeholder?: string;
  
  /** 是否必填 */
  required?: boolean;
  
  /** 默认值 */
  defaultValue?: any;
  
  /** 验证规则 */
  validator?: (value: any) => boolean | string;
  
  /** 选项列表（用于 select 类型） */
  options?: Array<{ label: string; value: any }>;
  
  /** 最小值（用于 number 类型） */
  min?: number;
  
  /** 最大值（用于 number 类型） */
  max?: number;
  
  /** 最大长度（用于 text 和 textarea 类型） */
  maxLength?: number;
}

/**
 * 表单验证结果接口
 */
export interface ValidationResult {
  /** 是否验证通过 */
  valid: boolean;
  
  /** 错误信息（按字段名分组） */
  errors: Record<string, string>;
}

// ==================== API 响应 ====================

/**
 * API 响应基础接口
 */
export interface ApiResponse<T = any> {
  /** 是否成功 */
  success: boolean;
  
  /** 响应数据 */
  data?: T;
  
  /** 错误信息 */
  error?: string;
  
  /** 错误代码 */
  code?: string;
}

/**
 * 分页数据接口
 */
export interface PaginatedData<T> {
  /** 数据列表 */
  items: T[];
  
  /** 总数 */
  total: number;
  
  /** 当前页码 */
  page: number;
  
  /** 每页数量 */
  pageSize: number;
  
  /** 是否有更多数据 */
  hasMore: boolean;
}

// ==================== Store 状态 ====================

/**
 * 加载状态接口
 */
export interface LoadingState {
  /** 是否正在加载 */
  loading: boolean;
  
  /** 错误信息 */
  error: string | null;
}

/**
 * 宠物 Store 状态接口
 */
export interface PetState extends LoadingState {
  /** 当前选中的宠物 */
  currentPet: PetInfo | null;
  
  /** 所有宠物列表 */
  pets: PetInfo[];
}

/**
 * 记录 Store 状态接口
 */
export interface RecordState extends LoadingState {
  /** 所有记录列表 */
  records: AnyRecord[];
}

/**
 * 健康 Store 状态接口
 */
export interface HealthState extends LoadingState {
  /** 疫苗记录列表 */
  vaccines: VaccineRecord[];
  
  /** 体重记录列表 */
  weights: WeightRecord[];
  
  /** 医疗记录列表 */
  medicals: MedicalRecord[];
}

/**
 * 相册 Store 状态接口
 */
export interface AlbumState extends LoadingState {
  /** 照片列表 */
  photos: Photo[];
}

// ==================== 工具类型 ====================

/**
 * 深度部分类型（递归将所有属性变为可选）
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * 深度只读类型（递归将所有属性变为只读）
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/**
 * 提取 Promise 的返回类型
 */
export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
