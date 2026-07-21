const Router = require('express')
const router = new Router()
const favoriteController = require('../controllers/favoriteController')
const AuthMiddleware = require('../middleware/AuthMiddleware')

router.get('/', AuthMiddleware, favoriteController.getFavorites)

router.post('/add', AuthMiddleware, favoriteController.addToFavorites)

router.delete('/remove', AuthMiddleware, favoriteController.removeFromFavorites)

module.exports = router