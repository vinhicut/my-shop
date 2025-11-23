import { createSlice } from "@reduxjs/toolkit";

const savedUser = JSON.parse(localStorage.getItem("user")) || null;

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: savedUser,
    },
    reducers: {
        login(state, action) {
            state.user = action.payload;
            localStorage.setItem("user",JSON.stringify(action.payload));
        },
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;

            localStorage.setItem("user", JSON.stringify(action.payload.user));
            localStorage.setItem("token", action.payload.token);
        },
        logout(state) {
            state.user = null;
            localStorage.removeItem("user")
        },
        register(state, action) {
            state.user = action.payload;
            localStorage.setItem("user", JSON.stringify(action.payload));
        },
    },
});
export const {login,loginSuccess, logout, register} = authSlice.actions;
export default authSlice.reducer;
