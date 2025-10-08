import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Nav bar/Header/Header'
import Exploremenu from '../../components/Nav bar/Exploremenu/Exploremenu'
import Fooddisplay from '../../components/Nav bar/Fooddisplay/Fooddisplay'
import Appdownload from '../../components/Appdownload/Appdownload'


const Home = () => {
  
  const [category,setCategory] = useState("All");
  return (
    <div>
      <Header/>
      <Exploremenu category={category} setCategory={setCategory}/>
      <Fooddisplay  category={category}/>
      <Appdownload/>
      
    </div>
  )
}

export default Home
