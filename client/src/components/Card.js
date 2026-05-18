import '../styles/Card.css'
import { Link } from 'react-router-dom'


export default function Card({id, img, title, description}){
    return(
            <div className="car-card">
                <img src={img} alt="car" className='card-img' />
                    <section className='description'>
                        <h2>{title}</h2>
                        <div>{description}</div>
                    </section>
                    <div className='btn-section'>
                        <Link to={`car/${id}`}><button>Подробнее</button></Link>
                        <button>Приобрести</button>
                    </div>
            </div>
    )
}