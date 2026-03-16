'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from '@/store/store';
import { UserProvider } from '@/context/UserContext';
import { CustomerProvider } from '@/context/CustomerContext';
import { AuthProvider } from '@/context/AuthContext';

export function Providers({ children }) {
    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <AuthProvider>
                    <UserProvider>
                        <CustomerProvider>
                            {children}
                        </CustomerProvider>
                    </UserProvider>
                </AuthProvider>
            </PersistGate>
        </Provider>
    );
}
