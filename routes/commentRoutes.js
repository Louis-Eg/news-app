const express = require('express')
const router = express.Router()
const CommentController = require('../controller/CommentController')

router.post('/', CommentController.createComment)
router.get('/', CommentController.getAllComments)
router.delete('/:id', CommentController.deleteComment)

module.exports = router

