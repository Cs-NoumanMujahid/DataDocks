'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers } from '@/store/slices/usersSlice';
import { useUser } from '@/context/UserContext';

export default function UsersListView() {
    const dispatch = useDispatch();
    const users = useSelector(state => state.users?.list || []);

    const { addUser, updateUser, deleteUser } = useUser();

    useEffect(() => {
        if (users.length === 0) dispatch(getUsers());
    }, []);


    console.log('Users list:', users);


    const testAddUser = async () => {
        await addUser({ id: 99, name: 'Test User', email: 'test@example.com' });
    };

    return (
        <div>
            <h2>Users (Mechanical View)</h2>
            <pre>{JSON.stringify(users, null, 2)}</pre>
            <button onClick={testAddUser}>Test Add User</button>
        </div>
    );
}