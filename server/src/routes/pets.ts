import { Router } from 'express'
import { readDatabase, writeDatabase, generateId } from '../db'
import { authMiddleware } from '../middlewares/auth'
import { CreatePetInput, UpdatePetInput, PetInfo } from '../types'

const router = Router()

router.get('/', authMiddleware, (req, res) => {
  const db = readDatabase()
  res.json(db.pets)
})

router.post('/', authMiddleware, (req, res) => {
  const input = req.body as CreatePetInput
  const now = new Date().toISOString()
  const pet: PetInfo = { id: generateId(), createdAt: now, updatedAt: now, ...input }
  const db = readDatabase()
  db.pets.push(pet)
  writeDatabase(db)
  res.status(201).json(pet)
})

router.put('/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const input = req.body as UpdatePetInput
  const db = readDatabase()
  const idx = db.pets.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const updated = { ...db.pets[idx], ...input, updatedAt: new Date().toISOString() }
  db.pets[idx] = updated
  writeDatabase(db)
  res.json(updated)
})

router.delete('/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const db = readDatabase()
  const idx = db.pets.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const removed = db.pets.splice(idx, 1)[0]
  writeDatabase(db)
  res.json(removed)
})

export default router