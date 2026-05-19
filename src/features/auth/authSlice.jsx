import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginUser } from "./authApi";

export const login=createAsyncThunk(
    "auth/login",
    async(data)=>{
        return await loginUser(data);

    }
);
const authSlice=createSlice({
    name:"auth",
    initialState:{
        user:null,
        loading:false,

    },
    extraReducers:(builder)=>{
        builder.addCase(login.pending,(state)=>{
            state.loading=true;
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.loading=false;
            state.user=action.payload;
            localStorage.setItem(
                "token",
                action.payload.token
            );
        })
        .addCase(login.rejected,(state)=>{
            state.loading=false;
        })
    }
})

export default authSlice.reducer;