const Router = require('express')
const router = new Router()
const favoriteController = require('../controllers/favoriteController')
const AuthMiddleware = require('../middleware/AuthMiddleware')

router.get('/:id', favoriteController.getFavorites)

router.post('/add', AuthMiddleware, favoriteController.addToFavorites)

router.delete('/:id', favoriteController.removeFromFavorites)

module.exports = router