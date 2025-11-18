import { Router } from 'express'
import { readDatabase, writeDatabase, generateId } from '../db'
import { authMiddleware } from '../middlewares/auth'
import { VaccineRecord, WeightRecord, MedicalRecord } from '../types'

const router = Router()

router.get('/vaccines', authMiddleware, (req, res) => {
  const { petId } = req.query as any
  const db = readDatabase()
  const list = petId ? db.vaccines.filter(v => v.petId === petId) : db.vaccines
  res.json(list)
})

router.post('/vaccines', authMiddleware, (req, res) => {
  const input = req.body as Omit<VaccineRecord, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  const now = new Date().toISOString()
  const status: VaccineRecord['status'] = 'completed'
  const record: VaccineRecord = { id: generateId(), createdAt: now, updatedAt: now, status, ...input }
  const db = readDatabase()
  db.vaccines.push(record)
  writeDatabase(db)
  res.status(201).json(record)
})

router.get('/weights', authMiddleware, (req, res) => {
  const { petId } = req.query as any
  const db = readDatabase()
  const list = petId ? db.weights.filter(v => v.petId === petId) : db.weights
  res.json(list)
})

router.post('/weights', authMiddleware, (req, res) => {
  const input = req.body as Omit<WeightRecord, 'id'>
  const record: WeightRecord = { id: generateId(), ...input }
  const db = readDatabase()
  db.weights.push(record)
  writeDatabase(db)
  res.status(201).json(record)
})

router.get('/medicals', authMiddleware, (req, res) => {
  const { petId } = req.query as any
  const db = readDatabase()
  const list = petId ? db.medicals.filter(v => v.petId === petId) : db.medicals
  res.json(list)
})

router.post('/medicals', authMiddleware, (req, res) => {
  const input = req.body as Omit<MedicalRecord, 'id' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const record: MedicalRecord = { id: generateId(), createdAt: now, updatedAt: now, ...input }
  const db = readDatabase()
  db.medicals.push(record)
  writeDatabase(db)
  res.status(201).json(record)
})

export default router