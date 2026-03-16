import { configureStore, combineReducers } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice';
import customersReducer from './slices/customersSlice';
import { persistReducer, persistStore } from 'redux-persist';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

// Next.js safe storage
const createNoopStorage = () => {
    return {
        getItem() { return Promise.resolve(null); },
        setItem() { return Promise.resolve(); },
        removeItem() { return Promise.resolve(); },
    };
};

const storage = typeof window !== 'undefined' ? createWebStorage('local') : createNoopStorage();

const persistConfig = {
    key: 'root',
    storage,
};

const rootReducer = combineReducers({
    users: usersReducer,
    customers: customersReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);
export default store;