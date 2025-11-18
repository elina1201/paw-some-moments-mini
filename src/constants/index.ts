/**
 * 宠物管理小程序 - 常量定义
 * 
 * 本文件定义了应用中使用的所有常量
 */

// ==================== 存储键名 ====================

/**
 * 本地存储键名常量
 */
export const STORAGE_KEYS = {
  /** 宠物信息 */
  PET_INFO: 'pet_info',
  
  /** 宠物列表 */
  PETS: 'pets',
  
  /** 当前宠物 ID */
  CURRENT_PET_ID: 'current_pet_id',
  
  /** 喂食记录 */
  FEEDING_RECORDS: 'feeding_records',
  
  /** 散步记录 */
  WALKING_RECORDS: 'walking_records',
  
  /** 洗澡记录 */
  BATH_RECORDS: 'bath_records',
  
  /** 美容记录 */
  GROOMING_RECORDS: 'grooming_records',
  
  /** 训练记录 */
  TRAINING_RECORDS: 'training_records',
  
  /** 玩耍记录 */
  PLAY_RECORDS: 'play_records',
  
  /** 所有记录（统一存储） */
  ALL_RECORDS: 'all_records',
  
  /** 疫苗记录 */
  VACCINE_RECORDS: 'vaccine_records',
  
  /** 体重记录 */
  WEIGHT_RECORDS: 'weight_records',
  
  /** 医疗记录 */
  MEDICAL_RECORDS: 'medical_records',
  
  /** 照片 */
  PHOTOS: 'photos',
  
  /** 用户设置 */
  USER_SETTINGS: 'user_settings',
  
  /** 数据版本 */
  DATA_VERSION: 'data_version',
  
  /** 最后备份时间 */
  LAST_BACKUP_TIME: 'last_backup_time'
} as const;

// ==================== 错误代码 ====================

/**
 * 错误代码常量
 */
export const ERROR_CODES = {
  // 数据相关错误
  DATA_NOT_FOUND: 'DATA_NOT_FOUND',
  DATA_INVALID: 'DATA_INVALID',
  DATA_SAVE_FAILED: 'DATA_SAVE_FAILED',
  DATA_LOAD_FAILED: 'DATA_LOAD_FAILED',
  DATA_DELETE_FAILED: 'DATA_DELETE_FAILED',
  DATA_CORRUPTED: 'DATA_CORRUPTED',
  
  // 验证相关错误
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  REQUIRED_FIELD_MISSING: 'REQUIRED_FIELD_MISSING',
  INVALID_FORMAT: 'INVALID_FORMAT',
  VALUE_OUT_OF_RANGE: 'VALUE_OUT_OF_RANGE',
  
  // 网络相关错误
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
  REQUEST_FAILED: 'REQUEST_FAILED',
  
  // 权限相关错误
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  
  // 业务相关错误
  OPERATION_FAILED: 'OPERATION_FAILED',
  DUPLICATE_ENTRY: 'DUPLICATE_ENTRY',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  
  // 文件相关错误
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  FILE_TYPE_NOT_SUPPORTED: 'FILE_TYPE_NOT_SUPPORTED',
  FILE_UPLOAD_FAILED: 'FILE_UPLOAD_FAILED',
  
  // 系统相关错误
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  SYSTEM_ERROR: 'SYSTEM_ERROR'
} as const;

// ==================== 记录类型 ====================

/**
 * 记录类型常量
 */
export const RECORD_TYPES = {
  FEEDING: 'feeding',
  WALKING: 'walking',
  BATH: 'bath',
  GROOMING: 'grooming',
  TRAINING: 'training',
  PLAY: 'play'
} as const;

/**
 * 记录类型显示名称
 */
export const RECORD_TYPE_LABELS: Record<string, string> = {
  [RECORD_TYPES.FEEDING]: '喂食',
  [RECORD_TYPES.WALKING]: '散步',
  [RECORD_TYPES.BATH]: '洗澡',
  [RECORD_TYPES.GROOMING]: '美容',
  [RECORD_TYPES.TRAINING]: '训练',
  [RECORD_TYPES.PLAY]: '玩耍'
};

/**
 * 记录类型图标
 */
export const RECORD_TYPE_ICONS: Record<string, string> = {
  [RECORD_TYPES.FEEDING]: '/static/icons/feeding.svg',
  [RECORD_TYPES.WALKING]: '/static/icons/walking.svg',
  [RECORD_TYPES.BATH]: '/static/icons/bath.svg',
  [RECORD_TYPES.GROOMING]: '/static/icons/grooming.svg',
  [RECORD_TYPES.TRAINING]: '/static/icons/training.svg',
  [RECORD_TYPES.PLAY]: '/static/icons/play.svg'
};

/**
 * 记录类型颜色
 */
export const RECORD_TYPE_COLORS: Record<string, string> = {
  [RECORD_TYPES.FEEDING]: '#ffd89b',
  [RECORD_TYPES.WALKING]: '#a8e6cf',
  [RECORD_TYPES.BATH]: '#e6f7ff',
  [RECORD_TYPES.GROOMING]: '#fff0f6',
  [RECORD_TYPES.TRAINING]: '#f0f5ff',
  [RECORD_TYPES.PLAY]: '#dda0dd'
};

// ==================== 健康状态 ====================

/**
 * 宠物健康状态常量
 */
export const HEALTH_STATUS = {
  HEALTHY: '健康',
  SICK: '生病',
  RECOVERING: '恢复中'
} as const;

/**
 * 疫苗状态常量
 */
export const VACCINE_STATUS = {
  COMPLETED: 'completed',
  DUE_SOON: 'due_soon',
  OVERDUE: 'overdue'
} as const;

/**
 * 疫苗状态显示名称
 */
export const VACCINE_STATUS_LABELS: Record<string, string> = {
  [VACCINE_STATUS.COMPLETED]: '已完成',
  [VACCINE_STATUS.DUE_SOON]: '即将到期',
  [VACCINE_STATUS.OVERDUE]: '已过期'
};

/**
 * 疫苗状态颜色
 */
export const VACCINE_STATUS_COLORS: Record<string, string> = {
  [VACCINE_STATUS.COMPLETED]: '#a8e6cf',
  [VACCINE_STATUS.DUE_SOON]: '#ffd89b',
  [VACCINE_STATUS.OVERDUE]: '#ffb3ba'
};

// ==================== 性格标签 ====================

/**
 * 可选性格标签列表
 */
export const PERSONALITY_TAGS = [
  '活泼',
  '粘人',
  '贪吃',
  '安静',
  '调皮',
  '温顺',
  '聪明',
  '胆小',
  '勇敢',
  '懒惰',
  '爱玩',
  '独立',
  '友好',
  '警惕',
  '好奇'
] as const;

/**
 * 照片标签列表
 */
export const PHOTO_TAGS = [
  '全部',
  '睡觉',
  '玩耍',
  '洗澡',
  '吃饭',
  '散步',
  '可爱',
  '搞笑',
  '户外',
  '室内'
] as const;

// ==================== 数值限制 ====================

/**
 * 数值限制常量
 */
export const LIMITS = {
  /** 最大性格标签数量 */
  MAX_PERSONALITY_TAGS: 5,
  
  /** 最大照片标签数量 */
  MAX_PHOTO_TAGS: 3,
  
  /** 最大图片大小 (字节) */
  MAX_IMAGE_SIZE: 2 * 1024 * 1024, // 2MB
  
  /** 最大图片数量 */
  MAX_IMAGES: 100,
  
  /** 最大宠物名称长度 */
  MAX_PET_NAME_LENGTH: 20,
  
  /** 最大品种名称长度 */
  MAX_BREED_LENGTH: 30,
  
  /** 最大位置长度 */
  MAX_LOCATION_LENGTH: 50,
  
  /** 最大备注长度 */
  MAX_NOTE_LENGTH: 200,
  
  /** 最大描述长度 */
  MAX_DESCRIPTION_LENGTH: 500,
  
  /** 最小体重 (kg) */
  MIN_WEIGHT: 0.1,
  
  /** 最大体重 (kg) */
  MAX_WEIGHT: 200,
  
  /** 最小喂食量 (克) */
  MIN_FEEDING_AMOUNT: 1,
  
  /** 最大喂食量 (克) */
  MAX_FEEDING_AMOUNT: 10000,
  
  /** 最小散步时长 (分钟) */
  MIN_WALKING_DURATION: 1,
  
  /** 最大散步时长 (分钟) */
  MAX_WALKING_DURATION: 480, // 8小时
  
  /** 最小散步距离 (公里) */
  MIN_WALKING_DISTANCE: 0.1,
  
  /** 最大散步距离 (公里) */
  MAX_WALKING_DISTANCE: 50,
  
  /** 分页大小 */
  PAGE_SIZE: 20,
  
  /** 最大备份数量 */
  MAX_BACKUPS: 5
} as const;

// ==================== 时间相关 ====================

/**
 * 时间格式常量
 */
export const DATE_FORMATS = {
  /** 日期格式 YYYY-MM-DD */
  DATE: 'YYYY-MM-DD',
  
  /** 时间格式 HH:mm */
  TIME: 'HH:mm',
  
  /** 日期时间格式 YYYY-MM-DD HH:mm */
  DATETIME: 'YYYY-MM-DD HH:mm',
  
  /** 完整日期时间格式 YYYY-MM-DD HH:mm:ss */
  FULL_DATETIME: 'YYYY-MM-DD HH:mm:ss'
} as const;

/**
 * 统计周期常量
 */
export const STATISTICS_PERIODS = {
  DAY: 'day',
  WEEK: 'week',
  MONTH: 'month',
  YEAR: 'year'
} as const;

/**
 * 统计周期显示名称
 */
export const STATISTICS_PERIOD_LABELS: Record<string, string> = {
  [STATISTICS_PERIODS.DAY]: '今日',
  [STATISTICS_PERIODS.WEEK]: '本周',
  [STATISTICS_PERIODS.MONTH]: '本月',
  [STATISTICS_PERIODS.YEAR]: '今年'
};

/**
 * 疫苗提醒天数
 */
export const VACCINE_REMINDER_DAYS = {
  /** 即将到期提醒天数 */
  DUE_SOON: 30,
  
  /** 过期天数 */
  OVERDUE: 0
} as const;

// ==================== 默认值 ====================

/**
 * 默认值常量
 */
export const DEFAULTS = {
  /** 默认头像 */
  DEFAULT_AVATAR: '/static/images/placeholder.svg',
  
  /** 默认性别 */
  DEFAULT_GENDER: '公',
  
  /** 默认健康状态 */
  DEFAULT_HEALTH_STATUS: '健康',
  
  /** 默认性格标签 */
  DEFAULT_PERSONALITY: ['活泼', '粘人', '贪吃'],
  
  /** 默认照片点赞数 */
  DEFAULT_LIKES: 0,
  
  /** 默认分页页码 */
  DEFAULT_PAGE: 1,
  
  /** 默认分页大小 */
  DEFAULT_PAGE_SIZE: 20
} as const;

// ==================== 正则表达式 ====================

/**
 * 正则表达式常量
 */
export const REGEX = {
  /** 日期格式 YYYY-MM-DD */
  DATE: /^\d{4}-\d{2}-\d{2}$/,
  
  /** 时间格式 HH:mm */
  TIME: /^\d{2}:\d{2}$/,
  
  /** 数字（整数或小数） */
  NUMBER: /^-?\d+(\.\d+)?$/,
  
  /** 正整数 */
  POSITIVE_INTEGER: /^[1-9]\d*$/,
  
  /** 正数（包括小数） */
  POSITIVE_NUMBER: /^(0|[1-9]\d*)(\.\d+)?$/,
  
  /** 手机号 */
  PHONE: /^1[3-9]\d{9}$/,
  
  /** 邮箱 */
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
} as const;

// ==================== 动画时长 ====================

/**
 * 动画时长常量 (毫秒)
 */
export const ANIMATION_DURATION = {
  /** 快速动画 */
  FAST: 150,
  
  /** 正常动画 */
  NORMAL: 300,
  
  /** 慢速动画 */
  SLOW: 500,
  
  /** Toast 显示时长 */
  TOAST: 2000,
  
  /** 加载提示最小显示时长 */
  MIN_LOADING: 500
} as const;

// ==================== 主题颜色 ====================

/**
 * 主题颜色常量
 */
export const THEME_COLORS = {
  /** 主色调 */
  PRIMARY: '#ff9a76',
  
  /** 次要色 */
  SECONDARY: '#fad390',
  
  /** 成功色 */
  SUCCESS: '#10b981',
  
  /** 警告色 */
  WARNING: '#f59e0b',
  
  /** 错误色 */
  ERROR: '#ef4444',
  
  /** 信息色 */
  INFO: '#3b82f6',
  
  /** 文本主色 */
  TEXT_PRIMARY: '#333333',
  
  /** 文本次色 */
  TEXT_SECONDARY: '#666666',
  
  /** 文本禁用色 */
  TEXT_DISABLED: '#999999',
  
  /** 背景色 */
  BACKGROUND: '#fef8f0',
  
  /** 卡片背景色 */
  CARD_BACKGROUND: '#fcf2dc',
  
  /** 边框色 */
  BORDER: '#f0f0f0'
} as const;

// ==================== 数据版本 ====================

/**
 * 数据版本常量
 */
export const DATA_VERSION = '1.0.0';

/**
 * 应用版本常量
 */
export const APP_VERSION = '1.0.0';

// ==================== 导出类型 ====================

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
export type ErrorCode = typeof ERROR_CODES[keyof typeof ERROR_CODES];
export type RecordTypeValue = typeof RECORD_TYPES[keyof typeof RECORD_TYPES];
export type HealthStatusValue = typeof HEALTH_STATUS[keyof typeof HEALTH_STATUS];
export type VaccineStatusValue = typeof VACCINE_STATUS[keyof typeof VACCINE_STATUS];
export type PersonalityTag = typeof PERSONALITY_TAGS[number];
export type PhotoTag = typeof PHOTO_TAGS[number];
export type StatisticsPeriodValue = typeof STATISTICS_PERIODS[keyof typeof STATISTICS_PERIODS];
