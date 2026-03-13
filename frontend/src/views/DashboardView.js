'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import Header from '@/components/Header/Header';
import SubHeader from '@/components/SubHeader/SubHeader';
import Sidebar from '@/components/Sidebar/Sidebar';
import DataTable from '@/components/Table/DataTable';
import { useDispatch, useSelector } from 'react-redux';
import { getCustomers } from '@/store/slices/customersSlice';
import { getUsers } from '@/store/slices/usersSlice';
import { useCustomer } from '@/context/CustomerContext';
import { useUser } from '@/context/UserContext';

export default function DashboardView() {
    const dispatch = useDispatch();
    const { list: customerList, isStale: customerStale } = useSelector((state) => state.customers);
    const { list: userList, isStale: userStale } = useSelector((state) => state.users);
    
    const { setSelectedCustomer, activeEntityType } = useCustomer();
    const { setSelectedUser } = useUser();

    const isCustomerView = activeEntityType === 'customer';

    React.useEffect(() => {
        if (customerStale) dispatch(getCustomers());
        if (userStale) dispatch(getUsers());
    }, [customerStale, userStale, dispatch]);


    React.useEffect(() => {
        return () => {
            setSelectedCustomer(null);
            setSelectedUser(null);
        };
    }, [setSelectedCustomer, setSelectedUser]);

    const customerCols = [
        { label: 'ID', field: 'id' },
        { label: 'Name', field: 'name' },
        { label: 'Phone', field: 'phone' },
        { label: 'Status', field: 'status' }
    ];

    const userCols = [
        { label: 'ID', field: 'id' },
        { label: 'Username', field: 'username' },
        { label: 'Email', field: 'email' },
        { label: 'Password', field: 'password' }
    ];

    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundImage: 'url("/background.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, md: 3 }
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1440px',
                    minHeight: '90vh',
                    bgcolor: '#fff',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.15)'
                }}
            >
                <Header />

                <SubHeader />

                <Box sx={{ flexGrow: 1, p: 4, display: 'flex', bgcolor: '#fff' }}>
                    <Sidebar />

                    <Box sx={{
                        flexGrow: 1,
                        ml: 4,
                        bgcolor: '#fbfbfd',
                        borderRadius: '20px',
                        border: '1px solid #f0f0f0',
                        p: 3,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', color: 'text.secondary' }}>
                            {isCustomerView ? 'Customer Management' : 'User Management'}
                        </Typography>
                        <DataTable 
                            data={isCustomerView ? customerList : userList} 
                            columns={isCustomerView ? customerCols : userCols}
                            entityType={activeEntityType}
                        />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
