import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Product from './Product'
const Home = () => {
  return (
    <div>
      <Header />
      <div className='row w-100'>
        <div className='col-3'>
        <Sidebar />
       
        </div>
        <div className='col-9'>
            <Product />
        </div>
      </div>
    </div>
  )
}

export default Home
