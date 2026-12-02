import { Link } from 'react-router-dom'
import '../styles/Services.css'

// Описание направлений хранится в одном списке, чтобы карточки было легко дополнять.
const services = [
    { number: '01', title: 'Помощь с выбором', description: 'Обсудите свои пожелания к автомобилю и сравните подходящие варианты из каталога.', action: 'Смотреть каталог', to: '/#catalog' },
    { number: '02', title: 'Консультация по автомобилю', description: 'Уточните характеристики, стоимость и интересующие вас детали выбранной модели.', action: 'Найти салон', to: '/service' },
    { number: '03', title: 'Осмотр и тест-драйв', description: 'Свяжитесь с салоном, чтобы узнать о возможности осмотреть автомобиль и организовать тест-драйв.', action: 'Связаться с салоном', to: '/service' },
]

export default function Services() {
    return (
        <main className='services-page'>
            <section className='services-intro' aria-labelledby='services-title'>
                <p className='services-eyebrow'>CAR heat · для вашего выбора</p>
                <h1 id='services-title'>Услуги <span>CAR heat</span></h1>
                <p>От первого знакомства с каталогом до вопросов о выбранном автомобиле — выберите, с чего начать.</p>
                <Link className='services-primary' to='/service'>Выбрать салон <span aria-hidden='true'>↗</span></Link>
            </section>
            <section className='services-list' aria-labelledby='services-list-title'>
                <p className='services-eyebrow'>Чем мы можем помочь</p>
                <h2 id='services-list-title'>Ваш следующий шаг</h2>
                <div className='services-grid'>
                    {services.map(service => (
                        <article className='services-card' key={service.number}>
                            <span className='services-number' aria-hidden='true'>{service.number}</span>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <Link to={service.to} className='services-link'>{service.action} <span aria-hidden='true'>→</span></Link>
                        </article>
                    ))}
                </div>
                {/* Условия не выдумываем: их необходимо уточнить в выбранном салоне. */}
                <p className='services-note'>Наличие услуг, условия и возможность тест-драйва уточняйте в выбранном салоне.</p>
            </section>
        </main>
    )
}
