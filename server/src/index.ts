import express from 'express'
import cors from 'cors'
import path from 'path'
import { config } from './config'
import authRoutes from './routes/auth'
import petRoutes from './routes/pets'
import recordRoutes from './routes/activities'
import healthRoutes from './routes/health'
import albumRoutes from './routes/albums'
import { errorHandler } from './middlewares/error'

const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))
app.use('/uploads', express.static(path.resolve(config.uploadDir)))

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.use(config.apiPrefix + '/auth', authRoutes)
app.use(config.apiPrefix + '/pets', petRoutes)
app.use(config.apiPrefix + '/records', recordRoutes)
app.use(config.apiPrefix + '/health', healthRoutes)
app.use(config.apiPrefix + '/album', albumRoutes)

app.use(errorHandler)

app.listen(config.port, () => {
  console.log(`server running http://localhost:${config.port}${config.apiPrefix}`)
})