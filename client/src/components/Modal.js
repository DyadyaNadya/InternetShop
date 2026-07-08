import { cars } from "./car_data"
import '../styles/Modal.css'
import { useRef, useState } from "react"

export default function Modal({Open, Close, modalType}){
    if (!Open) return null
    let title
    let content

    switch(modalType){
        case "favorite":
            title = 'Избранное'
            content = (
            <div className="favorite-item">

                {/* <div className="favorite-info">
                    <h3>Nissan GT-R R34</h3>
                    <p>$180 000</p>
                </div>

                <button className="remove-btn">
                    Remove
                </button> */}
            </div>
            )
            break

        case "register":
            title = 'Регистрация'
            content = (

        <form className="register-sign_form">
          <input className="login_field" placeholder="Логин" />
          <input className="password_field" placeholder="Пароль" />
          <button className="sign-resgister_button">Зарегистрироваться</button>
        </form>
            )
            break

        default:
            return null
    }

    return (
   
    <div className="modal-overlay" onClick={Close}>
        <div className="modal_window">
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