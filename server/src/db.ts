import fs from 'fs'
import path from 'path'
import { config } from './config'

type Collections = {
  users: any[]
  pets: any[]
  records: any[]
  vaccines: any[]
  weights: any[]
  medicals: any[]
  albums: any[]
  photos: any[]
}

const ensureDirs = () => {
  const dataDir = path.dirname(config.databaseFile)
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
  const uploadDir = config.uploadDir
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })
}

export const readDatabase = (): Collections => {
  ensureDirs()
  if (!fs.existsSync(config.databaseFile)) {
    const initial: Collections = { users: [], pets: [], records: [], vaccines: [], weights: [], medicals: [], albums: [], photos: [] }
    fs.writeFileSync(config.databaseFile, JSON.stringify(initial))
    return initial
  }
  const raw = fs.readFileSync(config.databaseFile, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch {
    const initial: Collections = { users: [], pets: [], records: [], vaccines: [], weights: [], medicals: [], albums: [], photos: [] }
    fs.writeFileSync(config.databaseFile, JSON.stringify(initial))
    return initial
  }
}

export const writeDatabase = (data: Collections) => {
  fs.writeFileSync(config.databaseFile, JSON.stringify(data, null, 2))
}

export const generateId = () => {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}