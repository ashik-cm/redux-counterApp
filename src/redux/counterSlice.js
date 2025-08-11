// Import the createSlice function from Redux Toolkit
// This function helps you write Redux logic more easily with less boilerplate.
import { createSlice } from "@reduxjs/toolkit";

// Create a "slice" of the Redux store for the counter feature
const counterSlice = createSlice({
    // Name of this slice of state (used internally by Redux Toolkit)
    name: 'counter',
    // The initial state for this slice
    initialState: {
        count: 0 // Our counter starts at 0
    },
    // Reducers: functions that handle state changes based on actions
    reducers: {
        // 'increment' action: increases the count by 1
        increment: (state) => {
            // With Redux Toolkit + Immer, you can "mutate" the state directly
            // because Immer makes immutable updates behind the scenes
            state.count++
        },
        //'decrement' action: decreases the count by 1
        decrement: (state) => {
            state.count--
        },
        // 'reset' action: reset the count to 0
        reset: (state) => {
            return {...state,count:0}
        },
        incrementByAmount:(state,actionByAmount)=>{
            state.count+= actionByAmount.payload
        }
    }
});
// Export the 'increment' action creator so we can dispatch it elsewhere
export const { increment,decrement, reset,incrementByAmount} = counterSlice.actions;
// Export the reducer function to be added to the Redux store
export default counterSlice.reducer;
