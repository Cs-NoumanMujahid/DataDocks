'use client';

import { createContext, useContext, useState } from 'react';
import { fetchUsers, addUserAPI } from '@/services/usersAPI';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = async (email, password) => {
        // Mock login logic ignoring pass initially as dummy data lacks passwords
        const users = await fetchUsers();
        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
            setUser(existingUser);
            return { success: true };
        } else {
            return { success: false, message: 'Invalid credentials. User not found.' };
        }
    };

    const register = async (name, email, password) => {
        const users = await fetchUsers();
        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
            return { success: false, message: 'This email is already registered.' };
        }

        const newUser = await addUserAPI({ name, email, password });
        setUser(newUser);
        return { success: true };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
