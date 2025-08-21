const router = require('express').Router()

const UserController = require('../controller/UserController')

router.post('/', UserController.Register)
router.post('/login', UserController.Login)
router.post('/forgot-password', UserController.ForgotPassword)
router.post('/reset-password', UserController.ResetPassword)

module.exports = router;