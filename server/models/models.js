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
    description: {type: DataTypes.TEXT, allowNull: false},
    image: {type: DataTypes.TEXT},
    specs: {type: DataTypes.JSONB, allowNull: false}
}) 

const FavoriteCars = sequelize.define('favorite_cars', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},

})

const Centers = sequelize.define('centers', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    city: {type: DataTypes.STRING},
    phone: {type: DataTypes.STRING},
    address: {type: DataTypes.STRING},
    hours: {type: DataTypes.TEXT}

})


Users.belongsToMany(Cars, {
    through: FavoriteCars
})

Cars.belongsToMany(Users, {
    through: FavoriteCars
})

FavoriteCars.belongsTo(Users,
    {
        foreignKey: 'userId'
    }
)

Users.hasMany(FavoriteCars, {
    foreignKey: 'userId'
});

FavoriteCars.belongsTo(Cars,
    {
        foreignKey: 'carId'
    }
)

Cars.hasMany(FavoriteCars, {
    foreignKey: 'carId'
});


module.exports = {
    Users,
    Cars,
    Centers,
    FavoriteCars
}