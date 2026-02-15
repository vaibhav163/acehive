import React, {useState} from 'react'
import './App.css'
import Header from './components/header/header.jsx'
import Home from './components/home/home.jsx'
import OverviewSection from './components/overview/overview.jsx'
import Highlight from './components/highlight/highlight.jsx'
import PriceList from './components/price lost/pricelist.jsx'
import Appwebsite from './components/location/appwebsite.jsx'
import PopupForm from './components/popupform/popupform.jsx'
import GodrejArden from './components/home/GodrejArden.jsx'
import About from './components/godrejarden/About.jsx'
import Amenities from './components/godrejarden/Amenities.jsx'
import ContactForm from './components/godrejarden/ContactForm.jsx'
import FloorPlan from './components/godrejarden/FloorPlan.jsx'
import Footer from './components/godrejarden/Footer.jsx'
import Gallery from './components/godrejarden/Gallery.jsx'
import Navbar from './components/godrejarden/Navbar.jsx'
import Hero from './components/godrejarden/Hero.jsx'
import Location from './components/godrejarden/Location.jsx'
import Pricing from './components/godrejarden/Pricing.jsx'
function App() {
   const [showContactForm, setShowContactForm] = useState(false);
 

  return (
    <>
      <div>
        {/* <Header />
        <Home/>
        <OverviewSection/>
        <Highlight/>
        <PriceList/> */}
        {/* <Appwebsite/>
        <PopupForm/> */}
        {/* <GodrejArden/> */}
        <div className="App">
      <Navbar onContactClick={() => setShowContactForm(true)} />
      <Hero onContactClick={() => setShowContactForm(true)} />
      <About />
      <Pricing onContactClick={() => setShowContactForm(true)} />
      <FloorPlan />
      <Amenities />
      <Gallery />
      <Location />
      <Footer onContactClick={() => setShowContactForm(true)} />
      
      {showContactForm && (
        <ContactForm onClose={() => setShowContactForm(false)} />
      )}
    </div>
      </div>
    </>
  )
}

export default App
