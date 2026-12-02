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
        const {login, password} = req.body

        if (!login || !password){
            return res.status(400).json({message: 'Введите логин и пароль'})
        }

        const user = await Users.findOne({where: {login}})
        if (!user){
            return res.status(401).json({message: 'Неверный логин или пароль'})
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Неверный логин или пароль' });
        }
        
        const accessToken = JWT.sign(
            { 
                id: user.id, 
                login: user.login,
                role: user.role 
            },
            process.env.SECRET_KEY, 
            { expiresIn: '1h' } 
        );
        
        const refreshToken = JWT.sign(
            {id: user.id},
            process.env.REFRESH_SECRET_KEY, 
            { expiresIn: '30d' } 
        );

        return res.json({message: 'Вход выполнен успешно', accessToken, refreshToken, user: {
            id: user.id,
            email: user.email,
            login: user.login, 
            role: user.role
        }})
        
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}


async refresh(req, res){
    try{
        const {refreshToken} = req.body
        if (!refreshToken){
            return res.status(401).json({message: "RefreshToken отсутствует"})
        }
       
        const decoded = JWT.verify(refreshToken, process.env.REFRESH_SECRET_KEY)
        const user = await Users.findByPk(decoded.id)

        if (!user){
            return res.status(401).json({message: "Такого пользователя нет"})
        }

        const accessToken = JWT.sign({
            id: user.id,
            login: user.login,
            role: user.role
        },
        process.env.SECRET_KEY,{
            expiresIn: '1h'
        })

        return res.json({
            accessToken
        })

    } catch(e) {
        return res.status(401).json({
            message: "RefreshToken недействителен"
        })
    }

}
}

module.exports = new UsersController()
