'use client';
import { createContext, useContext, useState } from 'react';
import React from 'react';
import { useDispatch } from 'react-redux';
import { markListStale } from '@/store/slices/customersSlice';
import { addCustomerAPI, updateCustomerAPI, deleteCustomerAPI } from '@/services/customersAPI';

const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
    const dispatch = useDispatch();
    const [selectedCustomer, setSelectedCustomer] = React.useState(null);
    const [activeEntityType, setActiveEntityType] = React.useState('customer'); // Default to customer

    const addCustomer = async (customer) => {
        try {
            const res = await addCustomerAPI(customer);
            dispatch(markListStale());
            return { success: true, data: res };
        } catch (error) {
            console.error('Add customer failed:', error);
            return { success: false, message: error.message || 'Failed to add customer' };
        }
    };

    const updateCustomer = async (id, updatedData) => {
        try {
            const res = await updateCustomerAPI(id, updatedData);
            dispatch(markListStale());
            return { success: true, data: res };
        } catch (error) {
            console.error('Update customer failed:', error);
            return { success: false, message: error.message || 'Failed to update customer' };
        }
    };

    const deleteCustomer = async (id) => {
        try {
            await deleteCustomerAPI(id);
            dispatch(markListStale());
            return { success: true };
        } catch (error) {
            console.error('Delete customer failed:', error);
            return { success: false, message: error.message || 'Failed to delete customer' };
        }
    };

    return (
        <CustomerContext.Provider value={{ 
            addCustomer, 
            updateCustomer, 
            deleteCustomer,
            selectedCustomer,
            setSelectedCustomer,
            activeEntityType,
            setActiveEntityType
        }}>
            {children}
        </CustomerContext.Provider>
    );
};

export const useCustomer = () => useContext(CustomerContext);