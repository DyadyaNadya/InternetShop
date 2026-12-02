import '../styles/App.css';
import Catalog from './Catalog.js';
import Header from './Header.js';
import Navigation from './Navigation.js';
import Promo from './Promo.js';
import CarPage from './CarPage.js';
import Service from './Service.js'
import Services from './Services.js'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Favorites from './Favorites.js';
import Modal from './Modal.js';
import Blank from './Blank.js';


export default function App() {
  
  return (
    <>
      <BrowserRouter>
      <Header />
      <Promo />
      <Navigation />

        <Routes>
          <Route path='/' element={<Catalog />} />
          <Route path="/car/:id" element={<CarPage />} />
          <Route path="/service" element={<Service />} />
          {/* /service остаётся страницей салонов, а /services — разделом услуг. */}
          <Route path="/services" element={<Services />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/blank" element={<Blank />} />


        </Routes>
      </BrowserRouter>
      
    </>
  )
}


