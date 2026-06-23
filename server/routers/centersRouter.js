const Router = require('express')
const router = new Router()
const centersController = require('../controllers/centersController')

router.get('/', centersController.getAll)
router.get('/:id', centersController.getById)

router.post('/create', centersController.create)

router.delete('/:id', centersController.delete)

router.put('/:id', centersController.update)

module.exports = router