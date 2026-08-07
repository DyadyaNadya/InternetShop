const Router = require('express')
const router = new Router()
const userController = require('../controllers/userController')

router.post('/registration', userController.registration)
router.post('/login', userController.login)
// router.get('/auth', userController.check)
router.get('/', userController.getAllUsers)
router.get('/:id', userController.getUserById)
router.post('/refresh', userController.refresh)



module.exports = router