export type Gender = '公' | '母'
export type HealthStatus = '健康' | '生病' | '恢复中'
export type RecordType = 'feeding' | 'walking' | 'bath' | 'grooming' | 'training' | 'play'
export type VaccineStatus = 'completed' | 'due_soon' | 'overdue'
export type MedicalStatus = 'normal' | 'treated'

export interface PetInfo {
  id: string
  name: string
  avatar: string
  breed: string
  gender: Gender
  birthday: string
  weight: string
  adoptDate: string
  personality: string[]
  location: string
  status: HealthStatus
  createdAt: string
  updatedAt: string
}

export type CreatePetInput = Omit<PetInfo, 'id' | 'createdAt' | 'updatedAt'>
export type UpdatePetInput = Partial<Omit<PetInfo, 'id' | 'createdAt' | 'updatedAt'>>

export interface BaseRecord {
  id: string
  petId: string
  type: RecordType
  date: string
  time: string
  note?: string
  createdAt: string
  updatedAt: string
}

export interface FeedingRecord extends BaseRecord {
  type: 'feeding'
  foodType: string
  amount: number
}

export interface WalkingRecord extends BaseRecord {
  type: 'walking'
  duration: number
  distance: number
  location: string
}

export interface BathRecord extends BaseRecord {
  type: 'bath'
  location?: string
  cost?: number
}

export interface GroomingRecord extends BaseRecord {
  type: 'grooming'
  services: string[]
  shop?: string
  cost?: number
}

export interface TrainingRecord extends BaseRecord {
  type: 'training'
  skill: string
  duration: number
  completion: number
}

export interface PlayRecord extends BaseRecord {
  type: 'play'
  activity: string
  duration: number
}

export type AnyRecord = FeedingRecord | WalkingRecord | BathRecord | GroomingRecord | TrainingRecord | PlayRecord
export type CreateRecordInput = Omit<AnyRecord, 'id' | 'createdAt' | 'updatedAt'>
export type UpdateRecordInput = Partial<Omit<AnyRecord, 'id' | 'petId' | 'type' | 'createdAt' | 'updatedAt'>>

export interface VaccineRecord {
  id: string
  petId: string
  name: string
  date: string
  nextDate?: string
  status: VaccineStatus
  createdAt: string
  updatedAt: string
}

export interface WeightRecord {
  id: string
  petId: string
  date: string
  weight: number
}

export interface MedicalRecord {
  id: string
  petId: string
  date: string
  type: string
  doctor?: string
  clinic?: string
  notes?: string
  status: MedicalStatus
  cost?: number
  medications?: string[]
  createdAt: string
  updatedAt: string
}

export interface Photo {
  id: string
  petId: string
  url: string
  date: string
  tags: string[]
  likes: number
  description: string
  createdAt: string
  updatedAt: string
}

export type CreatePhotoInput = Omit<Photo, 'id' | 'likes' | 'createdAt' | 'updatedAt'>
export type UpdatePhotoInput = Partial<Omit<Photo, 'id' | 'petId' | 'url' | 'createdAt' | 'updatedAt'>>