import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { readDatabase, writeDatabase, generateId } from '../db'
import { config } from '../config'
import { authMiddleware } from '../middlewares/auth'

const router = Router()

router.post('/register', (req, res) => {
  const { email, password, name } = req.body
  if (!email || !password) return res.status(400).json({ message: 'Invalid input' })
  const db = readDatabase()
  const exists = db.users.find(u => u.email === email)
  if (exists) return res.status(409).json({ message: 'Email exists' })
  const hash = bcrypt.hashSync(password, 10)
  const user = { id: generateId(), email, password: hash, name: name || '用户', createdAt: new Date().toISOString() }
  db.users.push(user)
  writeDatabase(db)
  const token = jwt.sign({ userId: user.id }, config.jwtSecret, { expiresIn: '7d' })
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } })
})

router.post('/login', (req, res) => {
  const { email, password } = req.body
  const db = readDatabase()
  const user = db.users.find(u => u.email === email)
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })
  const ok = bcrypt.compareSync(password, user.password)
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
  const token = jwt.sign({ userId: user.id }, config.jwtSecret, { expiresIn: '7d' })
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } })
})

router.get('/me', authMiddleware, (req, res) => {
  const userId = (req as any).userId
  const db = readDatabase()
  const user = db.users.find(u => u.id === userId)
  if (!user) return res.status(404).json({ message: 'Not found' })
  res.json({ id: user.id, email: user.email, name: user.name })
})

export default router