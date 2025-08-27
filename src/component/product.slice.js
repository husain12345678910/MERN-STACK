import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import axios from 'axios';



export const productThunk = createAsyncThunk("product", async() => {
    try {
        const response = await axios.get("https://dummyjson.com/products")
        return response.data.products;
    } catch (e) {
        console.log(e)
    }
})


const productSlice = createSlice({

    name: 'product',
    initialState: {
        product: [],
        loading: false,
        cart: []
    },

    reducers: {
        addCart: (state, action) => {
            state.cart.push(action.payload)
        }
    },


    removeCart: (state, action) => {
        state.cart = state.cart.filter(res => res.id !== action.payload)
    },



    extraReducers: (builder) => {
        builder.addCase(productThunk.pending, (state, action) => {
            state.loading = true;
        })

        builder.addCase(productThunk.fulfilled, (state, action) => {
            state.product = action.payload;
        })


        builder.addCase(productThunk.rejected, (state, action) => {
            state.loading = true;
        })
    },


})

export const { addCart, removeCart } = productSlice.actions;
export default productSlice.reducer;