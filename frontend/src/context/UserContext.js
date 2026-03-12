'use client';
import { createContext, useContext } from 'react';
import { useDispatch } from 'react-redux';
import { getUsers } from '@/store/slices/usersSlice';
import { addUserAPI, updateUserAPI, deleteUserAPI } from '@/services/usersAPI';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const dispatch = useDispatch();

    const addUser = async (user) => {
        await addUserAPI(user);
        dispatch(getUsers());
    };

    const updateUser = async (id, updatedData) => {
        await updateUserAPI(id, updatedData);
        dispatch(getUsers());
    };

    const deleteUser = async (id) => {
        await deleteUserAPI(id);
        dispatch(getUsers());
    };

    return (
        <UserContext.Provider value={{ addUser, updateUser, deleteUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);