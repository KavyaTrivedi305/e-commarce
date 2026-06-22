import React from 'react'
import { increment, decrement, billProduct } from '../counter/counterSlice';
import { useSelector, useDispatch } from 'react-redux'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const Bill = ({ show, setShow }) => {
    let billData = useSelector((state) => state.counter.cart)
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    let total = 0

    return (
        <div>
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                centered
            >
                <Modal.Header
                    closeButton
                    style={{
                        background: 'linear-gradient(135deg, #7b2ff7, #9b4dff)',
                        color: '#fff',
                        borderBottom: 'none'
                    }}
                >
                    <Modal.Title className="text-center w-100" style={{ fontWeight: 600 }}>
                        🧾 Your Bill
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body
                    style={{
                        background: '#f5f0ff',
                        maxHeight: '60vh',
                        overflowY: 'auto'
                    }}
                >
                    {billData.length === 0 ? (
                        <p className="text-center text-muted my-4">Your cart is empty.</p>
                    ) : (
                        <div className="row g-2">
                            {billData.map((item, index) => {
                                total += item.price
                                return (
                                    <div className="col-12" key={index}>
                                        <div
                                            className="d-flex justify-content-between align-items-center p-2 px-3 rounded"
                                            style={{
                                                background: '#fff',
                                                border: '1px solid #e0d4ff',
                                                boxShadow: '0 1px 3px rgba(123,47,247,0.08)'
                                            }}
                                        >
                                            <span style={{ color: '#4b1c91', fontWeight: 500 }}>
                                                {item.title}
                                            </span>
                                            <span style={{ color: '#7b2ff7', fontWeight: 600 }}>
                                                ${item.price}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}

                    <hr style={{ borderColor: '#c9a8ff', margin: '16px 0' }} />

                    <div
                        className="d-flex justify-content-between align-items-center px-2"
                        style={{ fontSize: '1.1rem' }}
                    >
                        <span style={{ color: '#4b1c91', fontWeight: 600 }}>Total:</span>
                        <span style={{ color: '#7b2ff7', fontWeight: 700, fontSize: '1.3rem' }}>
                            ${total.toFixed(2)}
                        </span>
                    </div>
                </Modal.Body>

                <Modal.Footer style={{ background: '#f5f0ff', borderTop: '1px solid #e0d4ff' }}>
                    <Button
                        onClick={handleClose}
                        style={{
                            background: 'linear-gradient(135deg, #7b2ff7, #9b4dff)',
                            border: 'none',
                            fontWeight: 500,
                            padding: '8px 20px'
                        }}
                    >
                        Checkout
                    </Button>
                    <Button
                        variant="outline-secondary"
                        onClick={handleClose}
                        style={{
                            borderColor: '#9b4dff', color: '#7b2ff7',  fontWeight: 500,padding: '8px 20px'
                        }}
                    >
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default Bill 