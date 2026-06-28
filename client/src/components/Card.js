import '../styles/Card.css'
import { Link } from 'react-router-dom'


export default function Card({car}){
    return(
            <div className="car-card">
                <img src={`http://localhost:5010/${car.image}`} alt="car" className='card-img' />
                    <section className ='description'>
                        <h2>{car.name}</h2>
                        <div>{car.description}</div>
                    </section>
                    <div className ='btn-section'>
                        <Link to={`car/${car.id}`}><button>Подробнее</button></Link>
                        <button>Приобрести</button>
                    </div>
            </div>
    )
}