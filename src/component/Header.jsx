import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaCartShopping } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, billProduct } from '../counter/counterSlice';
import Bill from './Bill';

const Header = () => {
  const data = useSelector((state) => state)
  let cartData = useSelector((state) => state.counter.cart)
  let [modelopen, setModelopen] = useState(false)
  return (
    <div className='position-sticky top-0 z-1'>
      <div >

        <nav
          className="navbar navbar-expand-lg"
          style={{ backgroundColor: '#6C3FA0', boxShadow: '0 2px 8px rgba(108,63,160,0.3)' }}
        >
          <div className="container-fluid">
            <h4 style={{ color: '#FFFFFF', margin: 0, fontWeight: 600, letterSpacing: '0.5px' }}>
              ShopNow
            </h4>
            <div>
              <ul className='d-flex list-unstyled align-items-center mb-0'>
                <li
                  className='p-2'
                  style={{ color: '#EDE0FA', fontWeight: 500, cursor: 'pointer' }}
                >
                  Home
                </li>

                <li className='px-2'>
                  <button
                    type="button"
                    className="btn position-relative"
                    onClick={() => setModelopen(!modelopen)}
                    style={{
                      backgroundColor: '#F59E0B', borderColor: '#F59E0B', color: '#FFFFFF', borderRadius: '8px',
                    }}
                  >
                    <FaCartShopping />
                    <div className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: '#FF4D6D', width: '18px', height: '18px', fontSize: '10px', fontWeight: '700', color: '#FFFFFF', minWidth: '18px' }}> {cartData.length}
                    </div>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>

      </div>
      {
        modelopen && <Bill show={modelopen} setShow={setModelopen} />
      }
    </div>
  )
}

export default Header