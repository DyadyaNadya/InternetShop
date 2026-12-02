import { cars } from "./car_data"
import '../styles/Modal.css'
import { useContext, useEffect, useRef, useState } from "react"
import axios from "axios"
import { AuthContext } from "../context/AuthContext"
import { fetchFavorites } from "../Api"

export default function Modal({Open, Close, modalType, setModalType}){
    const [email, setEmail] = useState('')
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const {isAuth, setUser, setIsAuth} = useContext(AuthContext)
    const [favoriteCars, setFavoriteCars] = useState([])

    // Запрашиваем избранное только при открытии окна авторизованным пользователем.
    useEffect(() =>{
        if (!isAuth || !Open || modalType !== 'favorite') {
            setFavoriteCars([])
            return
        }

        // Не обновляем состояние, если окно закрыли до завершения запроса.
        let active = true
        fetchFavorites()
            .then(cars => { if (active) setFavoriteCars(cars) })
            .catch(error => { if (active) console.error('Ошибка загрузки избранного', error) })

        return () => { active = false }
    }, [isAuth, Open, modalType])


    const handleRegisterSubmit = (e) =>{
        e.preventDefault()
        const user = {email, login, password}
        axios.post('http://localhost:5010/api/user/registration', user)
        .then(response => {
            alert("Вы зарегистрированы ")
        })
        .catch(error =>{
            alert("Ошибка регистрации", error)
        })
        Close()
        setEmail("")
        setLogin("")
        setPassword("")
    }

    const handleLoginSubmit = (e) =>{
        e.preventDefault()
        const user = {login, password}
        axios.post('http://localhost:5010/api/user/login', user)
        .then(response => {
            const data = response.data
            localStorage.setItem('userId', data.user.id)
            localStorage.setItem('login', data.user.login)
            localStorage.setItem('accessToken', data.accessToken)
            localStorage.setItem('refreshToken', data.refreshToken)

            setUser(data.user)
            setIsAuth(true)
        })
        .catch(error =>{
            alert("Ошибка входа")
            console.log(error)
        })
        Close()
        setEmail("")
        setLogin("")
        setPassword("")
    }

    const handleLogout = () =>{
        localStorage.removeItem("userId");
        localStorage.removeItem("login");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        setUser(null);
        setIsAuth(false);

        Close();

    }



    //ВЫБОР ТИПА МОДАЛЬНОГО ОКНА
    if (!Open) return null
    let title
    let content

    switch(modalType){
        case "favorite":
            title = 'Избранное'
            content = (
            <div className="favorite-list">
                {favoriteCars.map(car => (
                    <div className="favorite-item">
    
                        <div className="favorite-info">
                        {car.name}
                        </div>
    
                        {/* <button className="remove-btn" onClick={}>
                        Remove
                        </button> */}
                    </div> 
                ))}
            </div>
            )
            break

        case "register":
            title = 'Регистрация'
            content = (

        <form className="register-sign_form" onSubmit={handleRegisterSubmit}>
          <input placeholder="Почта" value={email} onChange={(e) => setEmail(e.target.value)}/>
          <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)}/>
          <input placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} type="password"/>
          <button className="modal_button" type="submit">Зарегистрироваться</button>
          <p>Если у вас уже есть аккаунт, <a href="#" onClick={(e)=>{
            e.preventDefault()
            setModalType("login")
          }}>войдите.</a></p>
        </form>
            )
            break
        
        case "login":
            title = 'Войти в аккаунт'
            content =(
                <form className="register-sign_form" onSubmit={handleLoginSubmit}>
                    <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)}/>
                    <input placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} type="password"/>
                    <button className="modal_button" type="submit">Войти в аккаунт</button>
                    <p>Нет аккаунта? <a href="#" onClick={(e) => {
                        e.preventDefault()
                        setModalType("register")
                    }}>Зарегистрируйтесь.</a></p>

                </form>
            )
            break

        case "logout":
            title = 'Выход из аккаунта'
            content = (
                <div className="logout">
                    <p>Вы уверены, что хотите выйти из аккаунта?</p>
                    <div className="logout-button_section">
                        <button className="modal_button" onClick={handleLogout}>Да</button>
                        <button className="modal_button" onClick = {Close}>Нет</button>
                    </div>
                </div>
            )
            break
        

        //Нужно сделать функционал, при котором будет осуществляться запись на встречу с дилером. И потом эту модалку использовать везде, где происходит "приобретение автомобиля"
        case "purchase":
            title = 'Подтвердите покупку'
            content = (
                <div className="purchase_confirm">
                    Вы уверены?
                    <div className="logout-button_section">
                        <button className="modal_button">Да</button>
                        <button className="modal_button" onClick = {Close}>Нет</button>
                    </div>
                </div>
            )
            break
            
        default:
            return null
    }

    return (
   
    <div className="modal-overlay" onClick={Close}>
        <div className="modal_window" onClick={(e) => e.stopPropagation()}>
            <div className="modal_header">
                <h2>{title}</h2>
                <button className="modal_close" onClick={Close}>×</button>
            </div>
            <div className="modal_content">
                {content}
            </div>

        </div>
    </div>
    )
}

