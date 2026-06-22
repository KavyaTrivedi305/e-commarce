import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { FaStar } from "react-icons/fa"; 
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, billProduct } from '../counter/counterSlice';

const Product = () => {
    let [prodata, setProdata] = useState([])
    const dispatch =  useDispatch();
    let cartData = useSelector((state)=> state.counter.cart)
    useEffect(() => {
        axios
            .get("https://dummyjson.com/products?limits=192")
            .then((response) => {
                console.log('prodata', response.data);
                setProdata(response.data.products)
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                console.log("Request completed");
            });
    }, [])
    console.log(cartData)

    return (
        <div className='container-fluid my-2' style={{ backgroundColor: '#FAF5FF', minHeight: '100vh', padding: '16px' }}>
            <div className='row justify-content-between text-center'>
                {
                    prodata.map((item, index) => {
                        return (
                            <div className='col-4 mb-3' key={index}>
                                <div
                                    className="card h-100"
                                    style={{
                                        border: '1px solid #E9D8F7',
                                        borderRadius: '12px',
                                        backgroundColor: '#FFFFFF',
                                        boxShadow: '0 2px 8px rgba(108, 63, 160, 0.08)',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                        overflow: 'hidden',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(108, 63, 160, 0.18)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(108, 63, 160, 0.08)';
                                    }}
                                >
                                    <img
                                        src={item.thumbnail}
                                        className="card-img-top"
                                        alt={item.title}
                                        style={{
                                            height: '200px',
                                            objectFit: 'contain',
                                            backgroundColor: '#F3EAFC',
                                            padding: '12px',
                                        }}
                                    />
                                    <div
                                        className="card-body"
                                        style={{ padding: '16px' }}
                                    >
                                        <h5
                                            className="card-title"
                                            style={{  color: '#3D1870',  fontWeight: 600,  fontSize: '15px',  marginBottom: '10px',
                                            }}
                                        >
                                            {item.title}
                                        </h5>
                                        <div
                                            className='d-flex justify-content-between py-2' style={{ borderTop: '1px solid #F3EAFC', borderBottom: '1px solid #F3EAFC', marginBottom: '12px', }}>
                                            <p
                                                className="card-text" style={{ color: '#6C3FA0', fontWeight: 700, fontSize: '16px', margin: 0, }}>                                             
                                                 ${item.price}
                                            </p>
                                            <p
                                                className='card-text'
                                                style={{ color: '#6B7280', fontSize: '14px', margin: 0,
                                                }}
                                            >
                                                <FaStar style={{ color: '#F59E0B', marginRight: '4px' }} />
                                                {item.rating}
                                            </p>
                                        </div>
                                        <button
                                            className="btn w-100"
                                            style={{ backgroundColor: 'transparent', border: '1.5px solid #6C3FA0', color: '#6C3FA0', borderRadius: '8px', fontWeight: 600, fontSize: '13px', padding: '8px 0',letterSpacing:'5px',transition: 'background-color 0.2s, color 0.2s',   }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.backgroundColor = '#6C3FA0';
                                                e.currentTarget.style.color = '#FFFFFF';
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.backgroundColor = 'transparent';
                                                e.currentTarget.style.color = '#6C3FA0';
                                            }}
                                            onClick={() => dispatch(billProduct(item))} >
                                            ADD to CART
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Product