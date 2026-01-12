import { createSlice } from '@reduxjs/toolkit';

// initialisation du réduseur compteur
const initialState = {
    value : 0,
}
// création du réducteur compteur (counter reduser)
export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: () => {
        },
        decrement: ()=>{

    },
    },
    
            

})
// décrémentation 
export const {increment, decrement} = counterSlice.actions ;
export default counterSlice.reducer ;