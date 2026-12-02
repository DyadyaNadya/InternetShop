import '../styles/Card.css'
import { Link } from 'react-router-dom'
import { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { addFavorite, removeFavorite } from '../Api'
import Modal from './Modal'
import { getCarImage } from '../carImages'


export default function Card({car, favoriteIds, setFavoriteCars}){
    const {isAuth} = useContext(AuthContext)
    const isFavorite = favoriteIds.has(car.id)
    const [loginOpen, setLoginOpen] = useState(false)
    const [modalType, setModalType] = useState('login')
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)

    
    async function handleFavorite(e){
        e.preventDefault()

        if (!isAuth){
            setModalType('login')
            setLoginOpen(true)
            return
        }
        if (pending) return
        setPending(true)
        setError('')

        try{

           if (isFavorite){ 
            await removeFavorite(car.id)
            
            setFavoriteCars(prev =>
                prev.filter(item => item.id !== car.id)
            );
            
        
        } else {
            
            await addFavorite(car.id)
            setFavoriteCars(prev => [...prev, car]);

        }
        
    }

        catch(error){
            setError('Не удалось изменить избранное. Попробуйте ещё раз.')
        } finally { setPending(false) }


    }

    return(
            <div className="car-card">
                <img src={getCarImage(car)} alt={car.name} className='card-img' />
                <button className='favorite_button' onClick={handleFavorite} disabled={pending} aria-label={`${isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}: ${car.name}`} aria-pressed={isFavorite}><div className= {`favorite_icon ${isFavorite ? 'is_active' : '' }`}></div></button>
                    <section className ='description'>
                        <h2>{car.name}</h2>
                        <p>{car.description}</p>
                        {error && <p className='card-error' role='alert'>{error}</p>}
                        {/* Характеристики берём из данных автомобиля; отсутствие значения не ломает карточку. */}
                        <dl className='card-specs'>
                            <div><dt>Мощность</dt><dd>{car.specs?.engine_power || 'Не указана'}</dd></div>
                            <div><dt>Коробка передач</dt><dd>{car.specs?.transmission || 'Не указана'}</dd></div>
                        </dl>
                    </section>
                    <div className ='btn-section'>
                        <Link to={`car/${car.id}`}>Подробнее</Link>
                    </div>
                    <Modal Open={loginOpen} Close={() => setLoginOpen(false)} modalType={modalType} setModalType={setModalType} favoritePrompt />
            </div>
    )
}
