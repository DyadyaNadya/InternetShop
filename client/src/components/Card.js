import '../styles/Card.css'

export default function Card(){
    return(
        <div className="car-card">
            <img src="" alt="машина" className='card-img'></img>
                <section className='description'>
                    <h2>Название машины</h2>
                    <div>Тут в общем какое-то мало-мальское описание машины, красивые слова какие-нибудь, бла-бла-бла</div>
                </section>
        </div>
    )
}