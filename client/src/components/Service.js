import { useEffect, useState } from 'react'
import '../styles/Service.css'
import { fetchCenters } from '../Api'

export default function Service() {
    const [services, setServices] = useState([])
    useEffect(()=> {
        fetchCenters().then(data => setServices(data))
    }, [])
//     const services = [
//     {
//         city: "Москва",
//         address: "Ленинградский проспект, 37",
//         phone: "+7 (495) 234-88-21",
//         hours: "09:00 - 21:00"
//     },
//     {
//         city: "Санкт-Петербург",
//         address: "Невский проспект, 118",
//         phone: "+7 (812) 458-12-77",
//         hours: "08:00 - 20:00"
//     },
//     {
//         city: "Казань",
//         address: "улица Баумана, 54",
//         phone: "+7 (843) 315-44-09",
//         hours: "09:00 - 19:00"
//     },
//     {
//         city: "Екатеринбург",
//         address: "улица Малышева, 73",
//         phone: "+7 (343) 287-91-45",
//         hours: "10:00 - 21:00"
//     },
//     {
//         city: "Новосибирск",
//         address: "Красный проспект, 101",
//         phone: "+7 (383) 402-18-66",
//         hours: "08:00 - 20:00"
//     },
//     {
//         city: "Сочи",
//         address: "Курортный проспект, 92",
//         phone: "+7 (862) 315-67-10",
//         hours: "09:00 - 22:00"
//     }
// ]

    return (
        <section className="service-section">

            <h1 className="service-title">
                Салоны
            </h1>

            <div className="service-container">

                {services.map((service, index) => (
                    <div className="service-card" key={index}>

                        <h2>{service.city}</h2>

                        <div className="service-info">
                            <p>
                                <span>Адрес:</span>
                                {service.address}
                            </p>

                            <p>
                                <span>Телефон:</span>
                                {service.phone}
                            </p>

                            <p>
                                <span>Рабочие часы:</span>
                                {service.hours}
                            </p>
                        </div>

                        <button className="service-btn">
                            Записаться на встречу
                        </button>

                    </div>
                ))}

            </div>

        </section>
    )
}