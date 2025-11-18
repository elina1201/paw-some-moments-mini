import dotenv from 'dotenv'

dotenv.config()

export const config = {
  port: Number(process.env.PORT || 3001),
  jwtSecret: process.env.JWT_SECRET || 'pawsome-secret',
  uploadDir: process.env.UPLOAD_DIR || 'server/uploads',
  databaseFile: process.env.DATABASE_FILE || 'server/data/db.json',
  apiPrefix: '/api'
}