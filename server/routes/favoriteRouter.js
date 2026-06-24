const Router = require('express')
const router = new Router()
const favoriteController = require('../controllers/favoriteController')

router.get('/:id', favoriteController.getFavorites)

router.post('/create', favoriteController.addToFavorites)

router.delete('/:id', favoriteController.removeFromFavorites)

module.exports = router