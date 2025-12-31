import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import { useState } from 'react'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/Appdownload'

const Home = () => {
  const [catgary, setCatgary] = useState("All")

  return (
    <div>
      <Header />
      <ExploreMenu catgary={catgary} setCatgary={setCatgary}/>
      <FoodDisplay catgary={catgary} />
      <AppDownload />
    </div>
  )
}

export default Home