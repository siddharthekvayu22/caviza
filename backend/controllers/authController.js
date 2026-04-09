const asyncHandler = require('express-async-handler')
const User         = require('../models/User')
const { generateToken } = require('../middleware/auth')

// @desc  Register user
// @route POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400); throw new Error('Please fill all fields')
  }

  const exists = await User.findOne({ email })
  if (exists) { res.status(400); throw new Error('Email already registered') }

  const user = await User.create({ name, email, password })

  res.status(201).json({
    success: true,
    token: generateToken(user._id),
    user: { _id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

// @desc  Login user
// @route POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) { res.status(400); throw new Error('Email and password required') }

  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.matchPassword(password))) {
    res.status(401); throw new Error('Invalid email or password')
  }

  res.json({
    success: true,
    token: generateToken(user._id),
    user: { _id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

// @desc  Get current user profile
// @route GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
  res.json({ success: true, user })
})

// @desc  Update profile
// @route PUT /api/auth/me
const updateMe = asyncHandler(async (req, res) => {
  const { name, email } = req.body
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, email },
    { new: true, runValidators: true }
  )
  res.json({ success: true, user })
})

// @desc  Change password
// @route PUT /api/auth/password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  const user = await User.findById(req.user._id).select('+password')

  if (!(await user.matchPassword(currentPassword))) {
    res.status(400); throw new Error('Current password is incorrect')
  }

  user.password = newPassword
  await user.save()
  res.json({ success: true, message: 'Password updated' })
})

module.exports = { register, login, getMe, updateMe, changePassword }
