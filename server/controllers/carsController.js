const {Cars} = require('./models/models.js')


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
}