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
                    <Link to="/blank" className="nav-link">
                        <span>Пока заглушка</span>
                    </Link>
                </li>

                <li>
                    <Link to="/service" className="nav-link">
                        <span>Адреса салонов</span>
                    </Link>
                </li>

                <li>
                    <Link to="/blank" className="nav-link">
                        <span>Отзывы</span>
                    </Link>
                </li>

                <li>
                    <Link to="/blank" className="nav-link">
                        <span>Контакты</span>
                    </Link>
                </li>

            </ul>

            </div>
        
    )
}