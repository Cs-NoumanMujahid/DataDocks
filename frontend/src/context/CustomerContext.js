'use client';
import { createContext, useContext } from 'react';
import { useDispatch } from 'react-redux';
import { getCustomers } from '@/store/slices/customersSlice';
import { addCustomerAPI, updateCustomerAPI, deleteCustomerAPI } from '@/services/customersAPI';

const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
    const dispatch = useDispatch();

    const addCustomer = async (customer) => {
        await addCustomerAPI(customer);
        dispatch(getCustomers());
    };

    const updateCustomer = async (id, updatedData) => {
        await updateCustomerAPI(id, updatedData);
        dispatch(getCustomers());
    };

    const deleteCustomer = async (id) => {
        await deleteCustomerAPI(id);
        dispatch(getCustomers());
    };

    return (
        <CustomerContext.Provider value={{ addCustomer, updateCustomer, deleteCustomer }}>
            {children}
        </CustomerContext.Provider>
    );
};

export const useCustomer = () => useContext(CustomerContext);