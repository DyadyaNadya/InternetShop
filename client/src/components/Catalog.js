import '../styles/Catalog.css'
import '../styles/Card.css'
import '../styles/Search.css'
import Card from './Card'
import axios from "axios"
import {cars_data} from './car_data'
import { useState, useEffect, useContext} from 'react'
import { AuthContext } from '../context/AuthContext'
import { fetchCars, fetchFavorites } from '../Api'
import { useLocation } from 'react-router-dom'

export default function Catalog(){
    const { hash } = useLocation()
    const {user, isAuth} = useContext(AuthContext)
    const [cars, setCars] = useState([])
    const [favoriteCars, setFavoriteCars] = useState([])
    // После загрузки карточек повторяем прокрутку: до неё страница может быть слишком короткой.
    useEffect(() => {
        if (hash === '#catalog') document.getElementById('catalog')?.scrollIntoView()
    }, [hash, cars])
    useEffect(()=> {
        fetchCars().then(data => setCars(data))
        if (isAuth){
            fetchFavorites().then(setFavoriteCars)
        }
    }, [isAuth])

    const favoriteIds = new Set(
        favoriteCars.map(car => car.id)
    )
    // console.log(cars)
    console.log(favoriteCars)

    const [search, setSearch] = useState('')
    const filteredCars = cars.filter(car => car.name.toLowerCase().includes(search.toLowerCase()))

    return(
        <div className="catalog-wrapper" id="catalog">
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
                        favoriteCars = {favoriteCars}
                        setFavoriteCars = {setFavoriteCars}
                    />
                ))}
            </div> 
        </div>
    )
}
