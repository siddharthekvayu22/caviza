require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const morgan  = require('morgan')
const connectDB = require('./config/db')

connectDB()

const app = express()

// ── Middleware ──
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    // and any origin in development
    callback(null, true)
  },
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

// ── Routes ──
app.use('/api/auth',     require('./routes/auth'))
app.use('/api/products', require('./routes/products'))
app.use('/api/orders',   require('./routes/orders'))
app.use('/api/admin',    require('./routes/admin'))

// ── Health check ──
app.get('/api/health', (_, res) => res.json({ status: 'OK', time: new Date() }))

// ── 404 ──
app.use((req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` }))

// ── Global error handler ──
app.use((err, req, res, next) => {
  const status = res.statusCode !== 200 ? res.statusCode : 500
  res.status(status).json({
    success: false,
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
