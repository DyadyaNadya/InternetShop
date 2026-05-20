import { Link } from 'react-router-dom'
import '../styles/Navigation.css'


export default function Navigation(){
    return(
            <div className="nav-menu_wrapper">
                <ul className="nav-menu">
                    <li><button><Link to={'/'}><span>Каталог моделей</span></Link></button></li>
                    <li><button><span>Расчитать кредит</span></button></li>
                    <li><button><span>Сервисные центры</span></button></li>
                    <li><button><span>Льготные предложения</span></button></li>
                    <li><button><span>Поддержка</span></button></li>
                </ul>
            </div>
        
    )
}