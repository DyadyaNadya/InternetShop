const Router = require('express')
const router = new Router()
const carsController = require('../controllers/carsController')

router.get('/', carsController.getCars)
router.get('/:id', carsController.getCarById)

router.post('/create', carsController.createCar)

router.delete('/:id', carsController.deleteCar)

module.exports = router