import '../styles/Catalog.css'
import '../styles/Card.css'
import '../styles/Search.css'
import Card from './Card'
import axios from "axios"
import { cars_data } from './car_data'
import { useState, useEffect } from 'react'
import { fetchCars } from '../Api'

export default function Catalog(){
    const [search, setSearch] = useState('')
    const [cars, setCars] = useState([])
    useEffect(() => {
        fetchCars().then(data => setCars(data))
    }, [])
    console.log(cars)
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
                        // id={car.id}
                        // name = {car.name}
                        // description= {car.description}
                        // image={car.image}
                        car = {car}
                    />
                ))}
            </div> 
        </div>
    )
}