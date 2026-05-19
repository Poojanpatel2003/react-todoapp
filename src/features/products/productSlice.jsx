import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "./productApi";
export const getProducts=createAsyncThunk(
    "products/getProducts",
    async()=>{
        return await fetchProducts();
    }
);
const productSlice=createSlice({
    name:"products",
    initialState:{
        items:[],
        loading:false,
    },
    reducers:{
        addProduct:(state,action)=>{
            state.items.unshift(action.payload);
        },
        deleteProduct:(state,action)=>{
            state.items=state.items.filter(
                (item)=>item.id!==action.payload
            )
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getProducts.pending,(state)=>{
            state.loading=true;
        })
        .addCase(getProducts.fulfilled,(state,action)=>{
            state.loading=false;
            state.items=action.payload;
        })
        .addCase(getProducts.rejected,(state)=>{
            state.loading=false;
        })
        
    }
})
export const {addProduct,deleteProduct}=productSlice.actions;
export default productSlice.reducer;