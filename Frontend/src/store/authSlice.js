import { createSlice } from "@reduxjs/toolkit";

const initialState={
    userData:null,
    auth:false
}

const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
            login:(state,action)=>{
                state.userData= action.payload
                state.auth=true
            },
            logOut:(state,action)=>{
                state.userData=null
                state.auth=false
            }
    }
})

export const {login,logout}=authSlice.actions
export default authSlice.reducer