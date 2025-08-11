import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/counterSlice'

const Counter = () => {
  const [amount,setAmount]=useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()

  const handleIncrementAmount =()=>{
    if(amount){
      dispatch(incrementByAmount(+amount))
    }
    else{
      alert("Please enter a valid amount...!")
    }
  }

  return (
    <>
      <div className="border rounded p-4 text-center mt-2">
          <h1 style={{fontSize:'100px'}} className=''>{count}</h1>
          <div style={{width:'500px'}} className="d-flex justify-content-around my-5">
              <button className='btn btn-warning fw-bolder' onClick={()=>dispatch(decrement())}>Decrement</button>
              <button className='btn btn-danger fw-bolder' onClick={()=>dispatch(reset())}>Reset</button>
              <button className='btn btn-success fw-bolder' onClick={()=>dispatch(increment())}>Increment</button>
          </div>
          <div className="d-flex justify-content-between">
              <input onChange={e=>setAmount(e.target.value)} type="text" placeholder='Increment by amount' className='form-control'/>
              <button onClick={handleIncrementAmount} className='btn btn-info ms-3 fw-bolder'>Increment By Amount</button>
          </div>
      </div>
    </>
  )
}

export default Counter




{/* <div className='text-center'>Powered By Redux</div> */}
