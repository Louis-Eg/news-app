const router = require('express').Router()

const PostController = require('../controller/postController')

router.post('/create', PostController.CreatePost)
router.get('/all', PostController.GetAllPosts)
router.get('/filter', PostController.GetPostByFilter)

module.exports = router