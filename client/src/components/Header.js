import '../styles/Header.css'
import pink_cart from '../styles/images/pink_cart.png'
import pink_heart from '../styles/images/heart.png'
import { Link } from 'react-router-dom'

export default function Header(){
    return(
        <header>
           <div className='shop_name_wrapper'><span id="car-word_1" className="shop_name">CAR</span><span className='shop_name' id='car-word_2'>heat</span></div>
           <div className='button_section'>
               {/* <button className='cart_button'><img src= {pink_cart} alt='корзинка' className='cart_img'/><span className='cart_name'>Корзина</span></button> */}
               <Link to={'/favorites'}><button className='cart_button'><img src= {pink_heart} alt='heart' className='cart_img'/><span className='cart_name'>Избранное</span></button></Link>
           </div>


        </header>
    )    
}