import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config'

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ message: 'Unauthorized' })
  const token = header.replace('Bearer ', '')
  try {
    const payload = jwt.verify(token, config.jwtSecret) as any
    ;(req as any).userId = payload.userId
    next()
  } catch {
    res.status(401).json({ message: 'Unauthorized' })
  }
}