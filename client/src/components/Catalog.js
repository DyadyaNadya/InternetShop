import '../styles/Catalog.css'
import '../styles/Card.css'
import '../styles/Search.css'
import Card from './Card'
import axios from "axios"
import {cars_data} from './car_data'
import { useState, useEffect, useContext} from 'react'
import { AuthContext } from '../context/AuthContext'
import { fetchCars, fetchFavorites } from '../Api'

export default function Catalog(){
    const {user, isAuth} = useContext(AuthContext)
    const [cars, setCars] = useState([])
    const [favoriteIds, setFavoriteIds] = useState([])
    useEffect(()=> {
        fetchCars().then(data => setCars(data))
        if (isAuth){
            fetchFavorites().then(setFavoriteIds)
        }
    }, [isAuth])
    console.log(cars)
    console.log(favoriteIds)

    const [search, setSearch] = useState('')
    const filteredCars = cars.filter(car => car.name.toLowerCase().includes(search.toLowerCase()))

    return(
        <div className="catalog-wrapper">
            <h1>Наш каталог автомобилей</h1>
            <input
            className="search-bar"
            type="text"
            placeholder="Поиск машины..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
            <div className="catalog">
                {filteredCars.map(car => (
                    <Card 
                        key={car.id}
                        car = {car}
                        favoriteIds = {favoriteIds}
                        setFavoriteIds = {setFavoriteIds}
                    />
                ))}
            </div> 
        </div>
    )
}