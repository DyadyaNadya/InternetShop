import '../styles/Card.css'

export default function Card({img}){
    return(
        <div className="car-card">
            <img src={img} alt="car" className='card-img' />
                <section className='description'>
                    <h2>Название машины</h2>
                    <div>Тут в общем какое-то мало-мальское описание машины, красивые слова какие-нибудь, бла-бла-бла </div>
                </section>
                <div className='btn-section'>
                    <button>Подробнее</button>
                    <button>Приобрести</button>
                </div>
        </div>
    )
}