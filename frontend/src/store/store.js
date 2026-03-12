import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice';
import customersReducer from './slices/customersSlice';

const store = configureStore({
    reducer: {
        users: usersReducer,
        customers: customersReducer,
    },
});

export default store;