const router = require('express').Router()

const userRoutes = require('./userRoutes')
const postRoutes = require('./postRoutes')
const commentRoutes = require('./commentRoutes')
const newsRoutes = require('./newsRoutes')

router.use('/post', postRoutes)
router.use('/comment', commentRoutes)
router.use('/news', newsRoutes)

router.use('/register', userRoutes)

module.exports = router;