import { Router } from 'express'
import { readDatabase, writeDatabase, generateId } from '../db'
import { authMiddleware } from '../middlewares/auth'
import { AnyRecord, CreateRecordInput, UpdateRecordInput } from '../types'

const router = Router()

router.get('/', authMiddleware, (req, res) => {
  const { petId, type } = req.query as any
  const db = readDatabase()
  let list = db.records as AnyRecord[]
  if (petId) list = list.filter(r => r.petId === petId)
  if (type) list = list.filter(r => r.type === type)
  res.json(list)
})

router.post('/', authMiddleware, (req, res) => {
  const input = req.body as CreateRecordInput
  const now = new Date().toISOString()
  const record: AnyRecord = { id: generateId(), createdAt: now, updatedAt: now, ...input } as AnyRecord
  const db = readDatabase()
  db.records.push(record)
  writeDatabase(db)
  res.status(201).json(record)
})

router.put('/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const input = req.body as UpdateRecordInput
  const db = readDatabase()
  const idx = db.records.findIndex(r => r.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const updated = { ...db.records[idx], ...input, updatedAt: new Date().toISOString() }
  db.records[idx] = updated
  writeDatabase(db)
  res.json(updated)
})

router.delete('/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const db = readDatabase()
  const idx = db.records.findIndex(r => r.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const removed = db.records.splice(idx, 1)[0]
  writeDatabase(db)
  res.json(removed)
})

export default router