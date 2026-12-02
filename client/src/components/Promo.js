import neon_auto from '../styles/images/neon_car_2.jpg'
import '../styles/Promo.css'
import { Link } from 'react-router-dom'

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
                <p className='promo_kicker'>Автомобили с характером</p>
                <div className='promo_title'>Любой автомобиль на нашей витрине — это <span>HEAT</span></div>
                <p className='promo_description'>Найдите автомобиль, который подходит именно вам.</p>
                {/* Ссылка работает и с других страниц, где каталог ещё не открыт. */}
                <Link to='/#catalog' className='promo-btn' onClick={() => document.getElementById('catalog')?.scrollIntoView()}>Смотреть автомобили <span aria-hidden='true'>→</span></Link>
            </div>

        </div>
        </>
    )
}
