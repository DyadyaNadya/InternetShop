import { cars } from "./car_data"
import '../styles/Modal.css'
import { useState } from "react"

export default function Modal({Open, Close}){
    
    return (
    Open ? (
        <div className="modal-overlay" onClick={Close}>
    <div className="modal_window">

        <div className="modal_header">
            <h2>Избранное</h2>
            <button className="modal_close" onClick={Close}>×</button>
        </div>
        <div className="modal_content">

            <div className="favorite-item">

                <div className="favorite-info">
                    <h3>Nissan GT-R R34</h3>
                    <p>$180 000</p>
                </div>

                <button className="remove-btn">
                    Remove
                </button>
            </div>

        </div>

    </div>
</div>
       
    ) : null
)
}