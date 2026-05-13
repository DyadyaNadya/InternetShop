import '../styles/Catalog.css'
import Card from './Card'

export default function Catalog(){
    return(
        <div className="catalog-wrapper">
            <h1>Наш каталог автомобилей</h1>
            <div className="catalog">
                <Card />
            </div> 
        </div>
    )
}