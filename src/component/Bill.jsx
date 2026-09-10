import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import Header from './Header'

const Bill = () => {
    const billData = useSelector((state) => state.counter.cart)
    const subtotal = billData.reduce((sum, item) => sum + item.price * (item.qty || 1), 0)
    const total = subtotal * 1.18

    return (
        <>
            <Header />
            <div className="container py-5">
                <div className='mb-3'>
                    <Link to="/">
                        <Button variant="secondary">← Back to Shop</Button>
                    </Link>
                </div>
                <div className="card p-4">
                    <h2 className="mb-4">🧾 Your Bill</h2>
                    <div style={{ background: '#f5f0ff', padding: '20px', borderRadius: '12px' }}>
                        {billData.length === 0 ? (
                            <p className="text-center text-muted my-4">Your cart is empty.</p>
                        ) : (
                            <div className="row g-2">
                                {billData.map((item, index) => {
                                    const qty = item.qty || 1
                                    return (
                                        <div className="col-12" key={index}>
                                            <div
                                                className="d-flex justify-content-between align-items-center p-2 px-3 rounded"
                                                style={{
                                                    background: '#fff',
                                                    border: '1px solid #e0d4ff',
                                                    boxShadow: '0 1px 3px rgba(123,47,247,0.08)'
                                                }}>
                                                <div>
                                                    <div style={{ color: '#4b1c91', fontWeight: 500 }}>{item.title}</div>
                                                    <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                                                        {qty} × ${item.price.toFixed(2)} = ${(item.price * qty).toFixed(2)}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div style={{ color: '#6b7280', fontSize: '0.9rem', textAlign: 'right' }}>
                                                        Qty: {qty}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        <hr style={{ borderColor: '#c9a8ff', margin: '16px 0' }} />
                        <div className="d-flex justify-content-between align-items-center px-2" style={{ fontSize: '1.1rem' }}>
                            <span style={{ color: '#4b1c91', fontWeight: 600 }}>Total:</span>
                            <span style={{ color: '#7b2ff7', fontWeight: 700, fontSize: '1.3rem' }}>
                                ${total.toFixed(2)}
                            </span>
                        </div>
                    </div>
                    <div className="mt-4 d-flex gap-2">
                        <Button
                            style={{
                                background: 'linear-gradient(135deg, #7b2ff7, #9b4dff)',
                                border: 'none',
                                fontWeight: 500,
                                padding: '8px 20px'
                            }}
                        >
                            Checkout
                        </Button>
                        <Link to="/" style={{ textDecoration: 'none' }}>
                            <Button variant="outline-secondary" style={{ fontWeight: 500, padding: '8px 20px' }}>
                                cancel 
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Bill