'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCustomers } from '@/store/slices/customersSlice';
import { useCustomer } from '@/context/CustomerContext';

export default function CustomersListView() {
    const dispatch = useDispatch();
    const customers = useSelector(state => state.customers?.list || []);

    const { addCustomer, updateCustomer, deleteCustomer } = useCustomer();

    useEffect(() => {
        if (customers.length === 0) dispatch(getCustomers());
    }, []);

    console.log('Customers list:', customers);

    // Example mutation
    const testAddCustomer = async () => {
        await addCustomer({ id: 99, userId: 1, name: 'Test Customer' });
    };

    return (
        <div>
            <h2>Customers (Mechanical View)</h2>
            <pre>{JSON.stringify(customers, null, 2)}</pre>
            <button onClick={testAddCustomer}>Test Add Customer</button>
        </div>
    );
}