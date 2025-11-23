import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        total: 0
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            state.items.push(product);
            state.total += product.price;
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            const items = state.items.find(p => p.id === id);
            if (items) {
                state.total -= items.price;
                state.items = state.items.filter(p => p.id !==id)
            }
        },
    }
});

export const {addToCart, removeFromCart} = cartSlice.actions;
export default cartSlice.reducer;