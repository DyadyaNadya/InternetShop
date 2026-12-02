import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Service.css'
import { fetchCenters } from '../Api'

export default function Service() {
    const [services, setServices] = useState([])
    const [status, setStatus] = useState('loading')

    useEffect(() => {
        // При уходе со страницы не обновляем состояние завершившимся запросом.
        let active = true
        fetchCenters().then(data => {
            if (active) { setServices(data); setStatus('ready') }
        }).catch(() => { if (active) setStatus('error') })
        return () => { active = false }
    }, [])

    return (
        <main className='service-section'>
            <div className='service-intro'>
                <div>
                    <Link to='/#catalog' className='service-back'>← Вернуться в каталог</Link>
                    <p className='service-eyebrow'>CAR heat · рядом с вами</p>
                    <h1 className='service-title'>Наши салоны</h1>
                    <p className='service-lead'>Выберите удобный салон и свяжитесь с нами, чтобы узнать об автомобиле.</p>
                </div>
                <div className='service-intro-mark' aria-hidden='true'>CH<span>✳</span></div>
            </div>

            <div className='service-list-heading'>
                <div><p className='service-eyebrow'>Найдите нас</p><h2>Адреса салонов</h2></div>
                {status === 'ready' && <p className='service-count'>Салонов: {services.length}</p>}
            </div>
            {status === 'loading' && <p className='service-status' role='status'>Загружаем адреса салонов…</p>}
            {status === 'error' && <p className='service-status' role='alert'>Не удалось загрузить салоны. Обновите страницу и попробуйте снова.</p>}
            {status === 'ready' && services.length === 0 && <p className='service-status'>Список салонов пока пуст.</p>}
            <div className='service-container'>
                {services.map(service => (
                    <article className='service-card' key={service.id}>
                        <div className='service-card-top'><span className='service-card-label'>Салон CAR heat</span><span className='service-symbol' aria-hidden='true'>↗</span></div>
                        <h3>{service.city || 'Город не указан'}</h3>
                        <dl className='service-info'>
                            <div><dt>Адрес</dt><dd>{service.address || 'Не указан'}</dd></div>
                            <div><dt>Телефон</dt><dd>{service.phone || 'Не указан'}</dd></div>
                            <div><dt>Часы работы</dt><dd>{service.hours || 'Не указаны'}</dd></div>
                        </dl>
                        {/* Телефонная ссылка выполняет реальное действие вместо незавершённой записи на встречу. */}
                        {service.phone && <a className='service-btn' href={`tel:${service.phone.replace(/[^\d+]/g, '')}`}>Позвонить в салон <span aria-hidden='true'>↗</span></a>}
                    </article>
                ))}
            </div>
        </main>
    )
}
