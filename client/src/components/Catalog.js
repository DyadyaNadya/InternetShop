import '../styles/catalog.css'

export default function Catalog(){
    return(
        <div className="catalog-wrapper">
            <h1>Наш каталог автомобилей</h1>
            <div className="catalog">
                <div className="car-card">
                    <img src="" alt="машина" className='card-img'></img>
                    <section className='description'>
                        <h2>Название машины</h2>
                        <div>Тут в общем какое-то мало-мальское описание машины, красивые слова какие-нибудь, бла-бла-бла</div>
                    </section>
                </div>
            </div> 
        </div>
    )
}