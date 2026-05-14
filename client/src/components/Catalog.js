import '../styles/Catalog.css'
import '../styles/Card.css'
import Card from './Card'
import bmwz4 from '../styles/images/cars/bmwz4_2-Photoroom.png'

export default function Catalog(){
    return(
        <div className="catalog-wrapper">
            <h1>Наш каталог автомобилей</h1>
            <div className="catalog">
                <Card img={bmwz4}/>
                <Card img={bmwz4}/>
                <Card img={bmwz4}/>
                <Card img={bmwz4}/>
                <Card img={bmwz4}/>
                <Card img={bmwz4}/>
            </div> 
        </div>
    )
}