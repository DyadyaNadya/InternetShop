import neon_auto from '../styles/images/neon_car_2.jpg'
import '../styles/Promo.css'

export default function Promo(){
    return(
        <>
        <div className='promo'>

            <img
                src={neon_auto}
                alt=""
                className='neon_auto'
            />

            <div className='promo_slogan'>    
                Только по-настоящему<br />
                <span>HEAT</span>овые автомобили<br />

            </div>

        </div>
        </>
    )
}