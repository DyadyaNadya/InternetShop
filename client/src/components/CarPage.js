import { useParams } from "react-router-dom";
import { cars } from "./car_data";
import engine from '../styles/images/engine.png'
import transmission from '../styles/images/transmission.png'
import speedometer from '../styles/images/speedometer.png'
import money from '../styles/images/money.png'
import '../styles/CarPage.css'


export default function CarPage(){
    const { id } = useParams()
    const car = cars.find(car => car.id === Number(id))

    return(
        <div className="car-section">
            <div className="car-showcase">
                <img src={car.img} alt={car.title} className="car-img"/>
                <div className="car-description">
                    <h1>{car.title}</h1>
                    {car.description}
                    <button className="buy-btn">
                        Купить автомобиль
                    </button>
                </div>
            </div>
            <div className="car-specs">
                <div className="technic-section">
                    <img src={engine} alt="engine" className="engine-pic"></img>
                    <p>{car.horsepower}</p>
                    <p>{car.V}</p>
                    <p>{car.moment}</p>
                </div>
                <div className="technic-section">
                    <img src={transmission} alt="transmission"></img>
                    <p>{car.transmission}</p>                  
                </div>
                <div className="technic-section">
                    <img src={speedometer} alt="speedometer"></img>
                    <p>{car["max-speed"]}</p>                       
                    <p>{car.acceleration}</p>                       
                </div>
                <div className="technic-section">
                    <img src={money} alt="money"></img>
                    <p>{car.cost}</p>
                    <p>{car.tax}</p>
                                        
                </div>
            </div>
        </div>
    )
}