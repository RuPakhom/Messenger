import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'

import authRouter from './routes/authRouter.js'

const app = express()

app.get('/', (req, res) => res.send('Hello World'))
app.use(helmet())
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(morgan('dev'))
app.use(compression())
app.use(rateLimit({ windowMs: 60000, max: 120 }))
app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)

app.listen(3000, () => console.log('Server starts'))
