const { Centers } = require('../models/models')

class CentersController {

    async getAll(req, res, next) {
        try {

            const centers = await Centers.findAll()

            return res.json(centers)

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения сервисных центров'
            })
        }
    }

    async getById(req, res, next) {
        try {

            const { id } = req.params

            const center = await Centers.findByPk(id)

            if (!center) {
                return res.status(404).json({
                    message: 'Сервисный центр не найден'
                })
            }

            return res.json(center)

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения сервисного центра'
            })
        }
    }

    async create(req, res, next) {
        try {

            const {
                city,
                phone,
                address,
                hours
            } = req.body

            const center = await Centers.create({
                city,
                phone,
                address,
                hours
            })

            return res.json(center)

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка создания сервисного центра'
            })
        }
    }

    async update(req, res, next) {
        try {

            const { id } = req.params

            const center = await Centers.findByPk(id)

            if (!center) {
                return res.status(404).json({
                    message: 'Сервисный центр не найден'
                })
            }

            await center.update(req.body)

            return res.json(center)

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка обновления сервисного центра'
            })
        }
    }

    async delete(req, res, next) {
        try {

            const { id } = req.params

            const deleted = await Centers.destroy({
                where: { id }
            })

            if (!deleted) {
                return res.status(404).json({
                    message: 'Сервисный центр не найден'
                })
            }

            return res.json({
                message: 'Сервисный центр успешно удален'
            })

        } catch (e) {

            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка удаления сервисного центра'
            })
        }
    }

}

module.exports = new CentersController()