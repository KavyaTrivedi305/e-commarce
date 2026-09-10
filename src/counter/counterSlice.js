import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    cart : []
  },
  reducers: {
    increment: state => {
      if(state.value < 10){
      state.value += 1
      }else{
        alert('you can only add 10 item at a time')
      }
    },
    decrement: state => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    billProduct: (state, action) => {
      const product = action.payload
      const existing = state.cart.find((item) => item.id === product.id)
      if (existing) {
        existing.qty = (existing.qty || 1) + 1
      } else {
        state.cart.push({ ...product, qty: 1 })
      }
    }
  }
})
export const { increment, decrement, incrementByAmount, billProduct} = counterSlice.actions

export default counterSlice.reducer