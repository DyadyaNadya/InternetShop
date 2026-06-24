const {Users} = require('../models/models')
const bcrypt = require('bcrypt')
const JWT = require('jsonwebtoken')


class UsersController{
    async getAllUsers(req, res, next) {
        try {
            const users = await Users.findAll()

            return res.json(users)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения пользователей'
            })
        }
    }

    async getUserById(req, res, next) {
        try {
            const { id } = req.params

            const user = await Users.findByPk(id)

            if (!user) {
                return res.status(404).json({
                    message: 'Пользователь не найден'
                })
            }

            return res.json(user)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка получения пользователя'
            })
        }
    }

        async registration(req, res, next) {
        try {
            const { email, login, password } = req.body

            const candidate = await Users.findOne({
                where: { email }
            })

            if (candidate) {
                return res.status(400).json({
                    message: 'Пользователь уже существует'
                })
            }

            const hashPassword = await bcrypt.hash(password, 5)

            const user = await Users.create({
                email,
                login,
                password: hashPassword
            })

            return res.json(user)
        }
        catch (e) {
            console.log(e.message)

            return res.status(500).json({
                message: 'Ошибка регистрации'
            })
        }
    }

async login(req, res, next){
    try {
        const {email, password} = req.body

        if (!email || !password){
            next(ApiError.badRequest('Данные нормально введи, дурашкинс'))
        }

        const user = await User.findOne({where: {email}})
        if (!user){
            next(ApiError.badRequest(error.message))
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Неверный email или пароль' });
        }
        
        const accessToken = JWT.sign(
            { 
                id: user.id, 
                email: user.email,
                role: user.role 
            },
            process.env.SECRET_KEY, 
            { expiresIn: '15m' } 
        );
        
        const refreshToken = JWT.sign(
            {id: user.id},
            process.env.REFRESH_SECRET_KEY, 
            { expiresIn: '2h' } 
        );

        return res.json({message: 'Вход выполнен успешно', accessToken, refreshToken, user: {
            id: user.id,
            email: user.email,
            name: user.name, 
            role: user.role
        }})
        
    } catch (error) {
        res.status(500).json({message: 'Ошибка входа'})
    }
}

}

module.exports = new UsersController()