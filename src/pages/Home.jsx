import React from 'react'
import Navbaar from '../Components/Navbaar'
import CategoryMenu from '../Components/CategoryMenu'
import FoodItems from '../Components/FoodItems'
import Cart from '../Components/Cart'

const Home = () => {
  return (
    <div>
        <Navbaar/>
        <CategoryMenu/>
        <FoodItems/>
        <Cart/>
    </div>
  )
}

export default Home