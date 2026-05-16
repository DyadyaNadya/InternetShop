import '../styles/Card.css'

export default function Card({img, title, description}){
    return(
        <div className="car-card">
            <img src={img} alt="car" className='card-img' />
                <section className='description'>
                    <h2>{title}</h2>
                    <div>{description}</div>
                </section>
                <div className='btn-section'>
                    <button>Подробнее</button>
                    <button>Приобрести</button>
                </div>
        </div>
    )
}