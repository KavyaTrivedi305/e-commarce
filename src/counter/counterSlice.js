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
    billProduct:(state,action) =>{
      console.log(action.payload)
       state.cart.push(action.payload)
      
    }
    
  }
})
export const { increment, decrement, incrementByAmount ,billProduct} = counterSlice.actions

export default counterSlice.reducer