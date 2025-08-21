import React, { useState } from 'react'
import './Home.css'
import Header from '../../component/Header/Header'
import Explore_Menu from '../../component/Explore_Menu/Explore_Menu'
import Food_display from '../../component/Food-Display/Food_display'
import Appdownload from '../../component/Appdownload/Appdownload'
const Home = () => {

  const [Category,setCategory]=useState('All')
  // useEffect(() => {
  //   console.log("Current Category in Home:", Category);
  // }, [Category]);


  return (
    <div>
      <Header/>
      <Explore_Menu Category={Category} setCategory={setCategory} />
      <Food_display Category={Category} />
      <Appdownload/>
    </div>
  )
}

export default Home
