const { json } = require('sequelize');
const { FavoriteCars, Cars } = require('../models/models')

class FavoriteController {

    async addToFavorites(req, res) {
        try {

            console.log("req.user:", req.user);
            console.log("req.body:", req.body);

            const userId = req.user.id
            const { carId } = req.body

            const favorite = await FavoriteCars.create({
                userId,
                carId
            })

            return res.json(favorite)

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка добавления в избранное'
            })
        }
    }

    async getFavorites(req, res) {

        try {

            const userId = req.user.id
            console.log(req.user)

            const favorites = await FavoriteCars.findAll({
                where: {
                    userId
                },
                include: [
                    {
                        model: Cars
                    }
                ]
            })

            // console.log(favorites)
            const cars = favorites.map(item => item.car)
            console.log(cars)

            return res.json(cars)

        } catch (e) {

            console.log(e)
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения избранного'
            })
        }
    }

    async removeFromFavorites(req, res) {

        try {

            const userId = req.user.id

            const {carId} = req.body

            console.log("USER:", req.user);
            console.log("BODY:", req.body);

            console.log({
    userId,
    carId
});
            const deleted = await FavoriteCars.destroy({
                where: {
                    userId,
                    carId
                }
            })

            if (!deleted) {
                return res.status(404).json({
                    message: 'Запись не найдена'
                })
            }

            return res.json({
                message: 'Удалено из избранного'
            })

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка удаления'
            })
        }
    }

}

module.exports = new FavoriteController()