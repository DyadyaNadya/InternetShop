import '../styles/Catalog.css'
import '../styles/Card.css'
import '../styles/Search.css'
import Card from './Card'
import { cars } from './car_data'
import { useState } from 'react'

export default function Catalog(){
     const [search, setSearch] = useState('')
    const filteredCars = cars.filter(car => car.title.toLowerCase().includes(search.toLowerCase()))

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
                        id={car.id}
                        title = {car.title}
                        description= {car.description}
                        img={car.img}
                    />
                ))}
            </div> 
        </div>
    )
}