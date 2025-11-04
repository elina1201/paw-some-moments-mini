/**
 * 数据验证器
 * 
 * 提供各种数据验证功能，确保数据的完整性和正确性
 */

import type {
  PetInfo,
  CreatePetInput,
  AnyRecord,
  CreateRecordInput,
  VaccineRecord,
  WeightRecord,
  MedicalRecord,
  Photo,
  ValidationResult
} from '@/types';

import {
  LIMITS,
  REGEX,
  HEALTH_STATUS,
  RECORD_TYPES,
  VACCINE_STATUS
} from '@/constants';

/**
 * 验证器类
 */
export class Validator {
  /**
   * 验证必填字段
   */
  private static validateRequired(value: any, fieldName: string): string | null {
    if (value === undefined || value === null || value === '') {
      return `${fieldName}不能为空`;
    }
    return null;
  }

  /**
   * 验证字符串长度
   */
  private static validateLength(
    value: string,
    fieldName: string,
    min?: number,
    max?: number
  ): string | null {
    if (min !== undefined && value.length < min) {
      return `${fieldName}长度不能少于${min}个字符`;
    }
    if (max !== undefined && value.length > max) {
      return `${fieldName}长度不能超过${max}个字符`;
    }
    return null;
  }

  /**
   * 验证数值范围
   */
  private static validateRange(
    value: number,
    fieldName: string,
    min?: number,
    max?: number
  ): string | null {
    if (min !== undefined && value < min) {
      return `${fieldName}不能小于${min}`;
    }
    if (max !== undefined && value > max) {
      return `${fieldName}不能大于${max}`;
    }
    return null;
  }

  /**
   * 验证日期格式
   */
  private static validateDate(value: string, fieldName: string): string | null {
    if (!REGEX.DATE.test(value)) {
      return `${fieldName}格式不正确，应为 YYYY-MM-DD`;
    }
    
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return `${fieldName}不是有效的日期`;
    }
    
    return null;
  }

  /**
   * 验证时间格式
   */
  private static validateTime(value: string, fieldName: string): string | null {
    if (!REGEX.TIME.test(value)) {
      return `${fieldName}格式不正确，应为 HH:mm`;
    }
    return null;
  }

  /**
   * 验证数字格式
   */
  private static validateNumber(value: any, fieldName: string): string | null {
    if (typeof value !== 'number' || isNaN(value)) {
      return `${fieldName}必须是有效的数字`;
    }
    return null;
  }

  /**
   * 验证宠物信息
   */
  static validatePetInfo(data: Partial<PetInfo> | CreatePetInput): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证名称
    const nameError = this.validateRequired(data.name, '宠物名称');
    if (nameError) {
      errors.name = nameError;
    } else {
      const lengthError = this.validateLength(
        data.name!,
        '宠物名称',
        1,
        LIMITS.MAX_PET_NAME_LENGTH
      );
      if (lengthError) errors.name = lengthError;
    }

    // 验证品种
    const breedError = this.validateRequired(data.breed, '品种');
    if (breedError) {
      errors.breed = breedError;
    } else {
      const lengthError = this.validateLength(
        data.breed!,
        '品种',
        1,
        LIMITS.MAX_BREED_LENGTH
      );
      if (lengthError) errors.breed = lengthError;
    }

    // 验证性别
    if (data.gender && !['公', '母'].includes(data.gender)) {
      errors.gender = '性别必须是"公"或"母"';
    }

    // 验证生日
    if (data.birthday) {
      const dateError = this.validateDate(data.birthday, '生日');
      if (dateError) {
        errors.birthday = dateError;
      } else {
        // 检查生日不能是未来日期
        const birthday = new Date(data.birthday);
        if (birthday > new Date()) {
          errors.birthday = '生日不能是未来日期';
        }
      }
    }

    // 验证领养日期
    if (data.adoptDate) {
      const dateError = this.validateDate(data.adoptDate, '领养日期');
      if (dateError) {
        errors.adoptDate = dateError;
      } else {
        // 检查领养日期不能是未来日期
        const adoptDate = new Date(data.adoptDate);
        if (adoptDate > new Date()) {
          errors.adoptDate = '领养日期不能是未来日期';
        }
        
        // 检查领养日期不能早于生日
        if (data.birthday) {
          const birthday = new Date(data.birthday);
          if (adoptDate < birthday) {
            errors.adoptDate = '领养日期不能早于生日';
          }
        }
      }
    }

    // 验证体重
    if (data.weight) {
      const weight = parseFloat(data.weight);
      if (isNaN(weight)) {
        errors.weight = '体重必须是有效的数字';
      } else {
        const rangeError = this.validateRange(
          weight,
          '体重',
          LIMITS.MIN_WEIGHT,
          LIMITS.MAX_WEIGHT
        );
        if (rangeError) errors.weight = rangeError;
      }
    }

    // 验证位置
    if (data.location) {
      const lengthError = this.validateLength(
        data.location,
        '位置',
        undefined,
        LIMITS.MAX_LOCATION_LENGTH
      );
      if (lengthError) errors.location = lengthError;
    }

    // 验证性格标签
    if (data.personality) {
      if (!Array.isArray(data.personality)) {
        errors.personality = '性格标签必须是数组';
      } else if (data.personality.length > LIMITS.MAX_PERSONALITY_TAGS) {
        errors.personality = `最多只能选择${LIMITS.MAX_PERSONALITY_TAGS}个性格标签`;
      }
    }

    // 验证健康状态
    if (data.status) {
      const validStatuses = Object.values(HEALTH_STATUS);
      if (!validStatuses.includes(data.status as any)) {
        errors.status = '健康状态不正确';
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证记录数据
   */
  static validateRecord(data: Partial<AnyRecord> | CreateRecordInput): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证宠物 ID
    const petIdError = this.validateRequired(data.petId, '宠物ID');
    if (petIdError) errors.petId = petIdError;

    // 验证记录类型
    const typeError = this.validateRequired(data.type, '记录类型');
    if (typeError) {
      errors.type = typeError;
    } else {
      const validTypes = Object.values(RECORD_TYPES);
      if (!validTypes.includes(data.type as any)) {
        errors.type = '记录类型不正确';
      }
    }

    // 验证日期
    if (data.date) {
      const dateError = this.validateDate(data.date, '日期');
      if (dateError) {
        errors.date = dateError;
      } else {
        // 检查日期不能是未来日期
        const recordDate = new Date(data.date);
        if (recordDate > new Date()) {
          errors.date = '记录日期不能是未来日期';
        }
      }
    }

    // 验证时间
    if (data.time) {
      const timeError = this.validateTime(data.time, '时间');
      if (timeError) errors.time = timeError;
    }

    // 验证备注长度
    if (data.note) {
      const lengthError = this.validateLength(
        data.note,
        '备注',
        undefined,
        LIMITS.MAX_NOTE_LENGTH
      );
      if (lengthError) errors.note = lengthError;
    }

    // 根据记录类型验证特定字段
    if (data.type === RECORD_TYPES.FEEDING) {
      const feedingData = data as any;
      
      // 验证食物类型
      const foodTypeError = this.validateRequired(feedingData.foodType, '食物类型');
      if (foodTypeError) errors.foodType = foodTypeError;
      
      // 验证食物量
      const amountError = this.validateRequired(feedingData.amount, '食物量');
      if (amountError) {
        errors.amount = amountError;
      } else {
        const numberError = this.validateNumber(feedingData.amount, '食物量');
        if (numberError) {
          errors.amount = numberError;
        } else {
          const rangeError = this.validateRange(
            feedingData.amount,
            '食物量',
            LIMITS.MIN_FEEDING_AMOUNT,
            LIMITS.MAX_FEEDING_AMOUNT
          );
          if (rangeError) errors.amount = rangeError;
        }
      }
    }

    if (data.type === RECORD_TYPES.WALKING) {
      const walkingData = data as any;
      
      // 验证时长
      const durationError = this.validateRequired(walkingData.duration, '散步时长');
      if (durationError) {
        errors.duration = durationError;
      } else {
        const numberError = this.validateNumber(walkingData.duration, '散步时长');
        if (numberError) {
          errors.duration = numberError;
        } else {
          const rangeError = this.validateRange(
            walkingData.duration,
            '散步时长',
            LIMITS.MIN_WALKING_DURATION,
            LIMITS.MAX_WALKING_DURATION
          );
          if (rangeError) errors.duration = rangeError;
        }
      }
      
      // 验证距离
      const distanceError = this.validateRequired(walkingData.distance, '散步距离');
      if (distanceError) {
        errors.distance = distanceError;
      } else {
        const numberError = this.validateNumber(walkingData.distance, '散步距离');
        if (numberError) {
          errors.distance = numberError;
        } else {
          const rangeError = this.validateRange(
            walkingData.distance,
            '散步距离',
            LIMITS.MIN_WALKING_DISTANCE,
            LIMITS.MAX_WALKING_DISTANCE
          );
          if (rangeError) errors.distance = rangeError;
        }
      }
      
      // 验证地点
      const locationError = this.validateRequired(walkingData.location, '散步地点');
      if (locationError) errors.location = locationError;
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证疫苗记录
   */
  static validateVaccineRecord(data: Partial<VaccineRecord>): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证宠物 ID
    const petIdError = this.validateRequired(data.petId, '宠物ID');
    if (petIdError) errors.petId = petIdError;

    // 验证疫苗名称
    const nameError = this.validateRequired(data.name, '疫苗名称');
    if (nameError) errors.name = nameError;

    // 验证接种日期
    const dateError = this.validateRequired(data.date, '接种日期');
    if (dateError) {
      errors.date = dateError;
    } else {
      const formatError = this.validateDate(data.date!, '接种日期');
      if (formatError) errors.date = formatError;
    }

    // 验证下次接种日期
    const nextDueError = this.validateRequired(data.nextDue, '下次接种日期');
    if (nextDueError) {
      errors.nextDue = nextDueError;
    } else {
      const formatError = this.validateDate(data.nextDue!, '下次接种日期');
      if (formatError) {
        errors.nextDue = formatError;
      } else if (data.date) {
        // 检查下次接种日期必须晚于接种日期
        const date = new Date(data.date);
        const nextDue = new Date(data.nextDue!);
        if (nextDue <= date) {
          errors.nextDue = '下次接种日期必须晚于接种日期';
        }
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证体重记录
   */
  static validateWeightRecord(data: Partial<WeightRecord>): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证宠物 ID
    const petIdError = this.validateRequired(data.petId, '宠物ID');
    if (petIdError) errors.petId = petIdError;

    // 验证日期
    const dateError = this.validateRequired(data.date, '测量日期');
    if (dateError) {
      errors.date = dateError;
    } else {
      const formatError = this.validateDate(data.date!, '测量日期');
      if (formatError) errors.date = formatError;
    }

    // 验证体重
    const weightError = this.validateRequired(data.weight, '体重');
    if (weightError) {
      errors.weight = weightError;
    } else {
      const numberError = this.validateNumber(data.weight!, '体重');
      if (numberError) {
        errors.weight = numberError;
      } else {
        const rangeError = this.validateRange(
          data.weight!,
          '体重',
          LIMITS.MIN_WEIGHT,
          LIMITS.MAX_WEIGHT
        );
        if (rangeError) errors.weight = rangeError;
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证医疗记录
   */
  static validateMedicalRecord(data: Partial<MedicalRecord>): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证宠物 ID
    const petIdError = this.validateRequired(data.petId, '宠物ID');
    if (petIdError) errors.petId = petIdError;

    // 验证日期
    const dateError = this.validateRequired(data.date, '就诊日期');
    if (dateError) {
      errors.date = dateError;
    } else {
      const formatError = this.validateDate(data.date!, '就诊日期');
      if (formatError) errors.date = formatError;
    }

    // 验证类型
    const typeError = this.validateRequired(data.type, '就诊类型');
    if (typeError) errors.type = typeError;

    // 验证医生
    const doctorError = this.validateRequired(data.doctor, '医生姓名');
    if (doctorError) errors.doctor = doctorError;

    // 验证医院
    const clinicError = this.validateRequired(data.clinic, '医院名称');
    if (clinicError) errors.clinic = clinicError;

    // 验证诊断说明
    const notesError = this.validateRequired(data.notes, '诊断说明');
    if (notesError) errors.notes = notesError;

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证照片数据
   */
  static validatePhoto(data: Partial<Photo>): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证宠物 ID
    const petIdError = this.validateRequired(data.petId, '宠物ID');
    if (petIdError) errors.petId = petIdError;

    // 验证照片 URL
    const urlError = this.validateRequired(data.url, '照片URL');
    if (urlError) errors.url = urlError;

    // 验证日期
    const dateError = this.validateRequired(data.date, '拍摄日期');
    if (dateError) {
      errors.date = dateError;
    } else {
      const formatError = this.validateDate(data.date!, '拍摄日期');
      if (formatError) errors.date = formatError;
    }

    // 验证标签
    if (data.tags) {
      if (!Array.isArray(data.tags)) {
        errors.tags = '标签必须是数组';
      } else if (data.tags.length > LIMITS.MAX_PHOTO_TAGS) {
        errors.tags = `最多只能选择${LIMITS.MAX_PHOTO_TAGS}个标签`;
      }
    }

    // 验证描述长度
    if (data.description) {
      const lengthError = this.validateLength(
        data.description,
        '描述',
        undefined,
        LIMITS.MAX_DESCRIPTION_LENGTH
      );
      if (lengthError) errors.description = lengthError;
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证健康数据（综合验证）
   */
  static validateHealthData(data: {
    vaccines?: Partial<VaccineRecord>[];
    weights?: Partial<WeightRecord>[];
    medicals?: Partial<MedicalRecord>[];
  }): ValidationResult {
    const errors: Record<string, string> = {};

    // 验证疫苗记录
    if (data.vaccines) {
      data.vaccines.forEach((vaccine, index) => {
        const result = this.validateVaccineRecord(vaccine);
        if (!result.valid) {
          errors[`vaccine_${index}`] = Object.values(result.errors).join(', ');
        }
      });
    }

    // 验证体重记录
    if (data.weights) {
      data.weights.forEach((weight, index) => {
        const result = this.validateWeightRecord(weight);
        if (!result.valid) {
          errors[`weight_${index}`] = Object.values(result.errors).join(', ');
        }
      });
    }

    // 验证医疗记录
    if (data.medicals) {
      data.medicals.forEach((medical, index) => {
        const result = this.validateMedicalRecord(medical);
        if (!result.valid) {
          errors[`medical_${index}`] = Object.values(result.errors).join(', ');
        }
      });
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }
}

/**
 * 导出验证器实例
 */
export default Validator;
