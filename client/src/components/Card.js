import '../styles/Card.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'


export default function Card({car, favoriteIds, setFavoriteCars}){
    const {isAuth} = useContext(AuthContext)
    const isFavorite = favoriteIds.has(car.id)
    console.log(isFavorite)

    
    async function handleFavorite(e){
        e.preventDefault()

        if (!isAuth){
            alert('Сперва необходимо зарегистрироваться')
            return
        }
        const token = localStorage.getItem('accessToken')

        try{

           if (isFavorite){ 
            await axios.delete("http://localhost:5010/api/favorite/remove", 
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                
                    data:{
                        carId: car.id
                    }

                }
            )
            
            setFavoriteCars(prev =>
                prev.filter(item => item.id !== car.id)
            );
            
        
        } else {
            
            await axios.post("http://localhost:5010/api/favorite/add",
            {
                carId: car.id
            },

            {
                headers: {
                    Authorization: `Bearer ${token}`
            }
            });
            setFavoriteCars(prev => [...prev, car]);

        }
        
    }

        catch(error){
            console.log(error)
        }


    }

    return(
            <div className="car-card">
                <img src={`http://localhost:5010/${car.image}`} alt={car.name} className='card-img' />
                <button className='favorite_button' onClick={handleFavorite} aria-label={`${isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}: ${car.name}`} aria-pressed={isFavorite}><div className= {`favorite_icon ${isFavorite ? 'is_active' : '' }`}></div></button>
                    <section className ='description'>
                        <h2>{car.name}</h2>
                        <p>{car.description}</p>
                        {/* Характеристики берём из данных автомобиля; отсутствие значения не ломает карточку. */}
                        <dl className='card-specs'>
                            <div><dt>Мощность</dt><dd>{car.specs?.engine_power || 'Не указана'}</dd></div>
                            <div><dt>Коробка передач</dt><dd>{car.specs?.transmission || 'Не указана'}</dd></div>
                        </dl>
                    </section>
                    <div className ='btn-section'>
                        <Link to={`car/${car.id}`}>Подробнее</Link>
                    </div>
            </div>
    )
}
