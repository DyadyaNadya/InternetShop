import '../styles/Catalog.css'
import '../styles/Card.css'
import '../styles/Search.css'
import Card from './Card'
import { useState, useEffect, useContext} from 'react'
import { AuthContext } from '../context/AuthContext'
import { fetchCars, fetchFavorites } from '../Api'
import { useLocation } from 'react-router-dom'

export default function Catalog(){
    const { hash } = useLocation()
    const {isAuth} = useContext(AuthContext)
    const [cars, setCars] = useState([])
    const [favoriteCars, setFavoriteCars] = useState([])
    const [catalogStatus, setCatalogStatus] = useState('loading')
    // После загрузки карточек повторяем прокрутку: до неё страница может быть слишком короткой.
    useEffect(() => {
        if (hash === '#catalog') document.getElementById('catalog')?.scrollIntoView()
    }, [hash, cars])
    useEffect(()=> {
        fetchCars().then(data => { setCars(data); setCatalogStatus('ready') }).catch(() => setCatalogStatus('error'))
        if (isAuth){
            fetchFavorites().then(setFavoriteCars).catch(() => setFavoriteCars([]))
        } else setFavoriteCars([])
    }, [isAuth])

    const favoriteIds = new Set(
        favoriteCars.map(car => car.id)
    )

    const [search, setSearch] = useState('')
    const filteredCars = cars.filter(car => car.name.toLowerCase().includes(search.trim().toLowerCase()))

    return(
        <div className="catalog-wrapper" id="catalog">
            <h1>Наш каталог автомобилей</h1>
            <label className='search-label' htmlFor='car-search'>Поиск по названию</label>
            <input
            id='car-search'
            className="search-bar"
            type="text"
            placeholder="Поиск машины..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
            {/* Живое сообщение помогает понять результат поиска и пользователям скринридеров. */}
            <p className='catalog-status' role='status'>
                {catalogStatus === 'loading' ? 'Загружаем автомобили…' : catalogStatus === 'error' ? 'Не удалось загрузить каталог. Обновите страницу и попробуйте снова.' : `Найдено автомобилей: ${filteredCars.length}`}
            </p>
            {catalogStatus === 'ready' && filteredCars.length === 0 && <p className='catalog-empty'>{search.trim() ? 'Ничего не найдено. Попробуйте изменить запрос.' : 'В каталоге пока нет автомобилей.'}</p>}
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
