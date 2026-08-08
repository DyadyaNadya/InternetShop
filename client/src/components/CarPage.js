import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchCarId, fetchCars } from "../Api";
import {cars_data} from "./car_data";
// import {cars} from "./Catalog"
import engine from '../styles/images/engine.png'
import transmission from '../styles/images/transmission.png'
import speedometer from '../styles/images/speedometer.png'
import money from '../styles/images/money.png'
import '../styles/CarPage.css'


export default function CarPage(){
    const [car, setCar] = useState(null)
    const { id } = useParams()
    useEffect(()=> {
        fetchCarId(id).then(data => setCar(data))
    }, [id])
    console.log(car)
    // const car = car.find(car => car.id === Number(id))
    if (!car){
        return <h2>Загрузка...</h2>
    }

    return(
        <div className="car-section">
            <div className="car-showcase">
                <img src={`http://localhost:5010/${car.image}`} alt={car.name} className="car-img"/>
                <div className="car-description">
                    <h1>{car.name}</h1>
                    {car.description}
                    <Link to={'/service'}>
                        <button className="buy-btn">
                            Купить автомобиль
                        </button>
                    </Link>
                </div>
            </div>
            <div className="car-specs">
                <div className="technic-section">
                    <img src={engine} alt="engine" className="engine-pic"></img>
                    <p>{car.specs.engine_power}</p>
                        {/* <p>{car.V}</p>
                        <p>{car.moment}</p> */}
                </div>
                <div className="technic-section">
                    <img src={transmission} alt="transmission"></img>
                    <p>{car.specs.transmission}</p>                  
                </div>
                <div className="technic-section">
                    <img src={speedometer} alt="speedometer"></img>
                    <p>{car.specs.max_speed}</p>                       
                    <p>{car.specs.acceleration}</p>                       
                </div>
                <div className="technic-section">
                    <img src={money} alt="money"></img>
                    <p>Стоимость: {car.specs.price}</p>
                    <p>Налог: {car.specs.tax}</p>
                                        
                </div>
            </div>
        </div>
    )
}