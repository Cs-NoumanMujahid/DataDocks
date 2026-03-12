'use client';

import { Provider } from 'react-redux';
import store from '@/store/store';
import { UserProvider } from '@/context/UserContext';
import { CustomerProvider } from '@/context/CustomerContext';
import { AuthProvider } from '@/context/AuthContext';

export function Providers({ children }) {
    return (
        <Provider store={store}>
            <AuthProvider>
                <UserProvider>
                    <CustomerProvider>
                        {children}
                    </CustomerProvider>
                </UserProvider>
            </AuthProvider>
        </Provider>
    );
}
