import '../styles/App.css';
import Catalog from './Catalog.js';
import Header from './Header.js';
import Navigation from './Navigation.js';
import Promo from './Promo.js';


export default function App() {
  return (
    <>
      <Header />
      <Promo />
      <Navigation />
      <Catalog />
      
    </>
  )
}


