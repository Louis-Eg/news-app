const express = require('express')
const mongoose = require('mongoose')
const cloudinary = require('cloudinary').v2
const multer = require('multer')

require('dotenv').config()

const indexRouter = require('./routes/indexRoutes')

const app = express()

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
})





app.use(express.json())
app.use(express.urlencoded({ extended: false }))

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log(`Database running on ${process.env.MONGO_URI}`))
    .catch(err => console.log(err))

app.use('/api/v1', indexRouter)

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`))