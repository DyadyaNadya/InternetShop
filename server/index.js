require('dotenv').config()
const cors = require('cors')
const express = require('express')
const sequelize = require ('./db')
const models = require('./models/models')
const router = require('./routes/index')
const fileUpload = require('express-fileupload')
const path = require('path')

const PORT = process.env.PORT || 5010
const app = express()
app.use(cors())
app.use(fileUpload({}))
app.use(express.static(path.resolve(__dirname, 'static')))
app.use(express.json())
app.use('/api', router)

const start = async () =>{
    try{
        await sequelize.authenticate()
        await sequelize.sync()
        app.listen(PORT, () => {
        console.log(`Сервер запущен на порту ${PORT}`);
    });

    } catch (e) {
        console.log(e)
    }
}



start()