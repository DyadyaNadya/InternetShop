import '../styles/Header.css'
import pink_cart from '../styles/images/pink_cart.png'
import pink_heart from '../styles/images/heart.png'
import user_logo from '../styles/images/user-icon.png'
import { Link } from 'react-router-dom'
import { useContext, useState } from 'react'
import Modal from './Modal'
import { AuthContext } from '../context/AuthContext'

export default function Header(){
    const [modalWindowType, setModalWindowType] = useState(null)
    const [isOpen, setIsOpen] = useState(false)
    const [favoritePrompt, setFavoritePrompt] = useState(false)
    const {user, isAuth} = useContext(AuthContext)
    return(
        <header>
           <div className='shop_name_wrapper'><span id="car-word_1" className="shop_name">CAR</span><span className='shop_name' id='car-word_2'>heat</span></div>
           <div className='button_section'>
               {/* Гость сначала входит в аккаунт, чтобы открыть своё избранное. */}
               <button className='header_button' onClick={() => {setFavoritePrompt(!isAuth); setIsOpen(true); setModalWindowType(isAuth ? "favorite" : "login")}} id='favorite'><img src= {pink_heart} alt='' className='cart_img'/><span className='cart_name'>Избранное</span></button>
               <button className='header_button' id='register' onClick={() => {setFavoritePrompt(false); setIsOpen(true); isAuth ? setModalWindowType("logout") : setModalWindowType("register")}}> <img src={user_logo} alt='' className='cart_img'/>{isAuth ? user.login : "Регистрация/вход"}</button>
               <Modal Open={isOpen} Close={() => setIsOpen(false)} modalType={modalWindowType} setModalType={setModalWindowType} favoritePrompt={favoritePrompt}/>
           </div>


        </header>
    )    
}
