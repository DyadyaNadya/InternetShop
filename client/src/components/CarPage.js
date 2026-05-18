import { useParams } from "react-router-dom";
import { cars } from "./car_data";
import '../styles/CarPage.css'


export default function CarPage(){
    const { id } = useParams()
    const car = cars.find(car => car.id === Number(id))

    return(
        <div className="car-section">
            <div className="car-showcase">
                <img src={car.img} alt={car.title} className="car-img"/>
                <div className="description">
                    <h1>{car.title}</h1>
                    {car.description}
                </div>
            </div>
            <div className="car-specs">khdggesjghhhhhhhhhhhhhhhhhhhhhhhrgsdgsd</div>
        </div>
    )
}