const Router = require('express')
const router = new Router()
const carsRouter = require('./carsRouter')
const userRouter = require('./userRouter')
const favoriteRouter = require('./favoriteRouter')
const centersRouter = require('./centersRouter')
const carInfoRouter = require('./carInfoRouter')

router.use('/cars', carsRouter)
router.use('/user', userRouter)
router.use('/car_info', carInfoRouter)
router.use('/favorite', favoriteRouter)
router.use('/centers', centersRouter)

module.exports = router