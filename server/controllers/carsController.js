const { where } = require('sequelize')
const {Cars} = require('../models/models.js')


class CarsController{
    async getCars(req, res, next){
        try{
            const data = await Cars.findAll()
            return res.json(data)
        }
        catch (e){
            console.log(e.message)
        }
    }

    async getCarById(req, res, next){
        try{
            const id = req.params.id
            const data = await Cars.findByPk(id)
            return res.json(data)
        }
        catch(e){
            console.log(e.message)
        }
    }

    async createCar(req,res,next){
        try{
            const {name, description, image} = req.body
            const car =  await Cars.create({name, description, image})
            return res.json(car)
        } catch (e) {
            console.log(e.message)
        }
    }
    async deleteCar(req,res,next){
        try{
            const id = req.params.id
            const deletedCar = await Cars.destroy({
                where: {id}
            })

            if (deletedCar){
                return res.json({message: 'Автомобиль успешно удален'})
            }
            else{
                res.status(404).json({message: 'Автомобиль не найден'})
            }
        }
        catch (e){
            res.json({message: 'Не получилось удалить, ошибка'})
        }
    }

}

module.exports = new CarsController()