import { Router } from 'express'
import multer from 'multer'
import path from 'path'
import { readDatabase, writeDatabase, generateId } from '../db'
import { authMiddleware } from '../middlewares/auth'
import { Photo } from '../types'
import { config } from '../config'

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, config.uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.random().toString(36).slice(2) + path.extname(file.originalname))
})

const upload = multer({ storage })
const router = Router()

router.get('/photos', authMiddleware, (req, res) => {
  const { petId } = req.query as any
  const db = readDatabase()
  const list = petId ? db.photos.filter(p => p.petId === petId) : db.photos
  res.json(list)
})

router.post('/photos', authMiddleware, (req, res) => {
  const input = req.body as Omit<Photo, 'id' | 'likes' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const photo: Photo = { id: generateId(), likes: 0, createdAt: now, updatedAt: now, ...input }
  const db = readDatabase()
  db.photos.push(photo)
  writeDatabase(db)
  res.status(201).json(photo)
})

router.post('/photos/upload', authMiddleware, upload.single('file'), (req, res) => {
  const file = req.file
  if (!file) return res.status(400).json({ message: 'No file' })
  const url = `/uploads/${file.filename}`
  res.json({ url })
})

router.put('/photos/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const db = readDatabase()
  const idx = db.photos.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const updated = { ...db.photos[idx], ...req.body, updatedAt: new Date().toISOString() }
  db.photos[idx] = updated
  writeDatabase(db)
  res.json(updated)
})

router.delete('/photos/:id', authMiddleware, (req, res) => {
  const id = req.params.id
  const db = readDatabase()
  const idx = db.photos.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ message: 'Not found' })
  const removed = db.photos.splice(idx, 1)[0]
  writeDatabase(db)
  res.json(removed)
})

export default router