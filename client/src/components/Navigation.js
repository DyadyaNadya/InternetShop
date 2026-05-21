import { Link } from 'react-router-dom'
import '../styles/Navigation.css'


export default function Navigation(){
    return(
            <div className="nav-menu_wrapper">
                <ul className="nav-menu">
                    <li><Link to={'/'}><button><span>Каталог моделей</span></button></Link></li>
                    <li><button><span>Расчитать кредит</span></button></li>
                    <li><button><span>Сервисные центры</span></button></li>
                    <li><button><span>Льготные предложения</span></button></li>
                    <li><button><span>Поддержка</span></button></li>
                </ul>
            </div>
        
    )
}