import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { fetchCarId } from '../Api'
import engine from '../styles/images/engine.png'
import transmission from '../styles/images/transmission.png'
import speedometer from '../styles/images/speedometer.png'
import money from '../styles/images/money.png'
import '../styles/CarPage.css'
import { getCarImage } from '../carImages'

export default function CarPage() {
    const [car, setCar] = useState(null)
    const [status, setStatus] = useState('loading')
    const { id } = useParams()

    useEffect(() => {
        // Игнорируем ответ предыдущего запроса при смене автомобиля или уходе со страницы.
        let active = true
        setStatus('loading')
        setCar(null)
        fetchCarId(id)
            .then(data => {
                if (!active) return
                setCar(data)
                setStatus(data ? 'ready' : 'missing')
            })
            .catch(() => { if (active) setStatus('error') })
        return () => { active = false }
    }, [id])

    if (status !== 'ready') {
        const message = status === 'loading' ? 'Загрузка автомобиля…' : status === 'missing' ? 'Автомобиль не найден' : 'Не удалось загрузить автомобиль'
        return <div className='car-state' role='status'><p>{message}</p><Link to='/#catalog'>Вернуться в каталог</Link></div>
    }

    // В API некоторые значения уже содержат единицы измерения и подписи; показываем их без изменений.
    const specs = car.specs || {}
    const groups = [
        { title: 'Двигатель', icon: engine, items: [['Мощность', specs.engine_power]] },
        { title: 'Трансмиссия', icon: transmission, items: [['Коробка передач', specs.transmission]] },
        { title: 'Динамика', icon: speedometer, items: [['Скорость', specs.max_speed], ['Разгон', specs.acceleration]] },
        { title: 'Расходы', icon: money, items: [['Налог', specs.tax]] },
    ]

    return (
        <main className='car-section'>
            <Link to='/#catalog' className='car-back'>← Вернуться в каталог</Link>
            <div className='car-showcase'>
                <div className='car-image-frame'>
                    <img src={getCarImage(car)} alt={car.name} className='car-img' />
                </div>
                <div className='car-description'>
                    <p className='car-eyebrow'>Автомобиль из каталога</p>
                    <h1>{car.name}</h1>
                    <p className='car-description-text'>{car.description}</p>
                    <div className='car-price'><span>Стоимость</span><strong>{specs.price || 'По запросу'}</strong></div>
                    {/* Ссылка ведёт к списку салонов, поэтому её название описывает реальное действие. */}
                    <Link to='/service' className='buy-btn'>Выбрать салон <span aria-hidden='true'>→</span></Link>
                </div>
            </div>
            <section className='car-details' aria-labelledby='car-details-title'>
                <h2 id='car-details-title'>Характеристики</h2>
                <div className='car-specs'>
                    {groups.map(group => (
                        <article className='technic-section' key={group.title}>
                            <div className='technic-heading'><img src={group.icon} alt='' /><h3>{group.title}</h3></div>
                            <dl>{group.items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || 'Не указано'}</dd></div>)}</dl>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    )
}
