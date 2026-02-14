import express from 'express'
import cors from 'cors'
import employeeRoutes from './routes/employeeRoutes'

const app = express()

const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}

app.use(cors(corsOptions));

app.use(express.json())
app.use('/api/employees', employeeRoutes)

export default app