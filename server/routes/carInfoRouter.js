const Router = require('express')
const router = new Router()
const carInfoController = require('../controllers/carInfoController')

router.get('/', carInfoController.getAll)
router.get('/:id', carInfoController.getById)

router.post('/create', carInfoController.create)

router.delete('/:id', carInfoController.delete)

router.put('/:id', carInfoController.update)


module.exports = router