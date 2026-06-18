const sequelize = require('../db')
const {DataType, DataTypes} = require('sequelize')

const Users = sequelize.define( 'users', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    email: {type: DataTypes.STRING, unique: true, allowNull: false},
    login: {type: DataTypes.STRING, allowNull: false},
    password: {type: DataTypes.STRING, allowNull: false},
    role: {type: DataTypes.STRING, defaultValue: "USER", allowNull: false}

})

const Cars = sequelize.define('cars', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, allowNull: false},
    description: {type: DataTypes.INTEGER, allowNull: false},
    image: {type: DataTypes.TEXT}
}) 

const Favorites = sequelize.define('favorites', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},

})

const FavoriteCars = sequelize.define('favorite_cars', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},

})

const CarInfo = sequelize.define('car_info', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    engine_power: {type: DataTypes.INTEGER, },
    transmission: {type: DataTypes.INTEGER, },
    max_speed: {type: DataTypes.INTEGER, },
    acceleration: {type: DataTypes.INTEGER, },
    price: {type: DataTypes.INTEGER, },
    tax: {type: DataTypes.INTEGER, },


})

const Centers = sequelize.define('centers', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    phone: {type: DataTypes.STRING},
    address: {type: DataTypes.STRING}

})


Users.hasOne(Favorites)
Favorites.belongsTo(Users)