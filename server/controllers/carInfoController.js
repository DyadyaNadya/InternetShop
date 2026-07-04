const { CarInfo } = require('../models/models')

class CarInfoController {

    async getAll(req, res, next) {
        try {
            const infos = await CarInfo.findAll()

            return res.json(infos)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения характеристик'
            })
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params

            const info = await CarInfo.findByPk(id)

            if (!info) {
                return res.status(404).json({
                    message: 'Характеристики не найдены'
                })
            }

            return res.json(info)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения характеристик'
            })
        }
    }

    async create(req, res, next) {
        try {
            const {
                engine_power,
                transmission,
                max_speed,
                acceleration,
                price,
                tax,
                carId
            } = req.body

            const info = await CarInfo.create({
                engine_power,
                transmission,
                max_speed,
                acceleration,
                price,
                tax,
                carId
            })

            return res.json(info)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка создания характеристик'
            })
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params

            const info = await CarInfo.findByPk(id)

            if (!info) {
                return res.status(404).json({
                    message: 'Характеристики не найдены'
                })
            }

            await info.update(req.body)

            return res.json(info)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка обновления характеристик'
            })
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params

            const deleted = await CarInfo.destroy({
                where: { id }
            })

            if (!deleted) {
                return res.status(404).json({
                    message: 'Характеристики не найдены'
                })
            }

            return res.json({
                message: 'Характеристики удалены'
            })
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка удаления характеристик'
            })
        }
    }

}

module.exports = new CarInfoController()