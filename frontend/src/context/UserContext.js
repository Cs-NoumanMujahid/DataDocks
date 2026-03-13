'use client';
import { createContext, useContext } from 'react';
import { useDispatch } from 'react-redux';
import { markListStale } from '@/store/slices/usersSlice';
import { addUserAPI, updateUserAPI, deleteUserAPI } from '@/services/usersAPI';
import { useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const dispatch = useDispatch();
    const [selectedUser, setSelectedUser] = useState(null);

    const addUser = async (user) => {
        try {
            const res = await addUserAPI(user);
            dispatch(markListStale());
            return { success: true, data: res };
        } catch (error) {
            console.error('Add user failed:', error);
            return { success: false, message: error.message || 'Failed to add user' };
        }
    };

    const updateUser = async (id, updatedData) => {
        try {
            const res = await updateUserAPI(id, updatedData);
            dispatch(markListStale());
            return { success: true, data: res };
        } catch (error) {
            console.error('Update user failed:', error);
            return { success: false, message: error.message || 'Failed to update user' };
        }
    };

    const deleteUser = async (id) => {
        try {
            await deleteUserAPI(id);
            dispatch(markListStale());
            return { success: true };
        } catch (error) {
            console.error('Delete user failed:', error);
            return { success: false, message: error.message || 'Failed to delete user' };
        }
    };

    return (
        <UserContext.Provider value={{
            addUser,
            updateUser,
            deleteUser,
            selectedUser,
            setSelectedUser
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);