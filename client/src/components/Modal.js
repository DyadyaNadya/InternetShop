import { cars } from "./car_data"
import '../styles/Modal.css'

export default function Modal({closeModal}){
    return(
        <div className="modal-overlay" onClick={closeModal}>
    <div className="modal_window">

        <div className="modal_header">
            <h2>Favorites</h2>
            <button className="modal_close" onClick={closeModal}>×</button>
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
       
    )
}