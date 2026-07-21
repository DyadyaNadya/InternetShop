import '../styles/Card.css'
import { Link } from 'react-router-dom'
import pink_heart from '../styles/images/heart.png'
import { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'


export default function Card({car, favoriteIds, setFavoriteIds}){
    const {user, isAuth} = useContext(AuthContext)
    // const [isFavorite, setIsFavorite] = useState(false)
    const isFavorite = favoriteIds.includes(car.id)

    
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
            
            setFavoriteIds(prev =>
                prev.filter(id => id !== car.id)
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
            setFavoriteIds(prev => [...prev, car.id]);

        }
        
    }

        catch(error){
            console.log(error)
        }


    }

    return(
            <div className="car-card">
                <img src={`http://localhost:5010/${car.image}`} alt="car" className='card-img' />
                <button className='favorite_button' onClick={handleFavorite}><div className= {`favorite_icon ${isFavorite ? 'is_active' : '' }`}></div></button>
                    <section className ='description'>
                        <h2>{car.name}</h2>
                        <p>{car.description}</p>
                    </section>
                    <div className ='btn-section'>
                        <Link to={`car/${car.id}`}><button>Подробнее</button></Link>
                        <button>Приобрести</button>
                    </div>
            </div>
    )
}