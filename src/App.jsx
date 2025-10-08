import React from 'react'
import Navbar from './components/Nav bar/Navbar'
import { Route, Routes } from 'react-router-dom'

// Import pages with capitalized names
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Placeorder from './pages/Placeorder/Placeorder'
import Footer from './components/Nav bar/Footer/Footer'
import { useState } from 'react'
import Loginpopup from './components/Loginpopup/Loginpopup'

const App = () => {

const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<Loginpopup setShowLogin={setShowLogin}/>:<></>}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin}/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<Placeorder />} />
        </Routes>
      </div>
      <Footer />
    </>

  )
}

export default App
