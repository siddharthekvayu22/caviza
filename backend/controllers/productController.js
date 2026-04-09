const asyncHandler = require('express-async-handler')
const Product      = require('../models/Product')
const { cloudinary } = require('../config/cloudinary')

// @desc  Get all products (with filters, sort, pagination)
// @route GET /api/products
const getProducts = asyncHandler(async (req, res) => {
  const { category, sort, search, page = 1, limit = 12, featured, newArrival } = req.query

  const query = {}
  if (category)   query.category    = category
  if (featured)   query.isFeatured  = true
  if (newArrival) query.isNewArrival = true
  if (search)     query.name        = { $regex: search, $options: 'i' }

  const sortMap = {
    'price-low':  { price: 1 },
    'price-high': { price: -1 },
    'rating':     { rating: -1 },
    'newest':     { createdAt: -1 },
    'name':       { name: 1 },
  }
  const sortBy = sortMap[sort] || { createdAt: -1 }

  const skip  = (Number(page) - 1) * Number(limit)
  const total = await Product.countDocuments(query)

  const products = await Product.find(query)
    .sort(sortBy)
    .skip(skip)
    .limit(Number(limit))

  res.json({
    success: true,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    products,
  })
})

// @desc  Get single product
// @route GET /api/products/:id
const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('reviews.user', 'name')
  if (!product) { res.status(404); throw new Error('Product not found') }
  res.json({ success: true, product })
})

// @desc  Create product (admin)
// @route POST /api/products
const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, originalPrice, category, features, sizes, stock, isFeatured, isNewArrival } = req.body

  // req.files comes from multer-cloudinary
  const images = req.files?.map(f => ({ url: f.path, publicId: f.filename })) || []

  if (images.length === 0) { res.status(400); throw new Error('At least one image is required') }

  const product = await Product.create({
    name, description,
    price:         Number(price),
    originalPrice: Number(originalPrice) || 0,
    category,
    features:      features ? JSON.parse(features) : [],
    sizes:         sizes    ? JSON.parse(sizes)    : [],
    stock:         Number(stock) || 0,
    isFeatured:    isFeatured === 'true',
    isNewArrival:  isNewArrival === 'true',
    images,
    createdBy: req.user._id,
  })

  res.status(201).json({ success: true, product })
})

// @desc  Update product (admin)
// @route PUT /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id)
  if (!product) { res.status(404); throw new Error('Product not found') }

  const updates = { ...req.body }
  if (updates.price)         updates.price         = Number(updates.price)
  if (updates.originalPrice) updates.originalPrice = Number(updates.originalPrice)
  if (updates.stock)         updates.stock         = Number(updates.stock)
  if (updates.features)      updates.features      = JSON.parse(updates.features)
  if (updates.sizes)         updates.sizes         = JSON.parse(updates.sizes)
  if (updates.isFeatured)    updates.isFeatured    = updates.isFeatured === 'true'
  if (updates.isNewArrival)  updates.isNewArrival  = updates.isNewArrival === 'true'

  // New images uploaded
  if (req.files?.length > 0) {
    // Delete old images from cloudinary
    for (const img of product.images) {
      await cloudinary.uploader.destroy(img.publicId)
    }
    updates.images = req.files.map(f => ({ url: f.path, publicId: f.filename }))
  }

  product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
  res.json({ success: true, product })
})

// @desc  Delete product (admin)
// @route DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) { res.status(404); throw new Error('Product not found') }

  // Remove images from cloudinary
  for (const img of product.images) {
    await cloudinary.uploader.destroy(img.publicId)
  }

  await product.deleteOne()
  res.json({ success: true, message: 'Product deleted' })
})

// @desc  Add review
// @route POST /api/products/:id/reviews
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body
  const product = await Product.findById(req.params.id)
  if (!product) { res.status(404); throw new Error('Product not found') }

  const alreadyReviewed = product.reviews.find(r => r.user.toString() === req.user._id.toString())
  if (alreadyReviewed) { res.status(400); throw new Error('You already reviewed this product') }

  product.reviews.push({ user: req.user._id, name: req.user.name, rating: Number(rating), comment })
  product.numReviews = product.reviews.length
  product.rating     = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length

  await product.save()
  res.status(201).json({ success: true, message: 'Review added' })
})

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview }
