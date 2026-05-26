import { Link } from 'react-router-dom'
import '../styles/Navigation.css'


export default function Navigation(){
    return(
            <div className="nav-menu_wrapper">
                <ul className="nav-menu">

                <li>
                    <Link to="/" className="nav-link">
                        <span>Каталог моделей</span>
                    </Link>
                </li>

                <li>
                    <Link to="/" className="nav-link">
                        <span>Рассчитать кредит</span>
                    </Link>
                </li>

                <li>
                    <Link to="/service" className="nav-link">
                        <span>Сервисные центры</span>
                    </Link>
                </li>

                <li>
                    <Link to="/" className="nav-link">
                        <span>Запчасти</span>
                    </Link>
                </li>

                <li>
                    <Link to="/" className="nav-link">
                        <span>Поддержка</span>
                    </Link>
                </li>

            </ul>

            </div>
        
    )
}