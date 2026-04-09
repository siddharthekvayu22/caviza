require('dotenv').config()
const connectDB = require('./config/db')
const User      = require('./models/User')

const seed = async () => {
  await connectDB()

  const exists = await User.findOne({ email: process.env.ADMIN_EMAIL })
  if (exists) {
    console.log('✅ Admin already exists:', process.env.ADMIN_EMAIL)
    process.exit(0)
  }

  await User.create({
    name:     'Admin',
    email:    process.env.ADMIN_EMAIL    || 'admin@caviza.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123',
    role:     'admin',
  })

  console.log('✅ Admin created:', process.env.ADMIN_EMAIL)
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
