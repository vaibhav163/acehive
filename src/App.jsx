import React from 'react'
import './App.css'
import Header from './components/header/header.jsx'
import Home from './components/home/home.jsx'
import OverviewSection from './components/overview/overview.jsx'
import Highlight from './components/highlight/highlight.jsx'
import PriceList from './components/price lost/pricelist.jsx'
import Appwebsite from './components/location/appwebsite.jsx'
import PopupForm from './components/popupform/popupform.jsx'
function App() {
 

  return (
    <>
      <div>
        {/* <Header />
        <Home/>
        <OverviewSection/>
        <Highlight/>
        <PriceList/> */}
        <Appwebsite/>
        <PopupForm/>
      </div>
    </>
  )
}

export default App
