'use client';

import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Box
} from '@mui/material';
import { useCustomer } from '@/context/CustomerContext';
import { useUser } from '@/context/UserContext';


export default function DataTable({ data, columns, entityType = 'customer' }) {
    const { selectedCustomer, setSelectedCustomer, setActiveEntityType } = useCustomer();
    const { selectedUser, setSelectedUser } = useUser();

    // Determine current selection and setter based on entity type
    const isCustomer = entityType === 'customer';
    const selection = isCustomer ? selectedCustomer : selectedUser;
    const setSelection = isCustomer ? setSelectedCustomer : setSelectedUser;

    const handleRowClick = (item) => {
        setActiveEntityType(entityType);
        
        if (selection?.id === item.id) {
            setSelection(null);
        } else {
            setSelection(item);
        }
    };

    return (
        <TableContainer
            component={Paper}
            sx={{
                width: '100%',
                maxHeight: 'calc(100vh - 250px)',
                borderRadius: '16px',
                boxShadow: 'none',
                bgcolor: 'transparent',
                overflow: 'auto',
                '&::-webkit-scrollbar': {
                    width: '6px',
                    height: '6px'
                },
                '&::-webkit-scrollbar-thumb': {
                    bgcolor: '#e0e0e0',
                    borderRadius: '10px'
                }
            }}
        >
            <Table stickyHeader aria-label="data table">
                <TableHead>
                    <TableRow>
                        {columns.map((col) => (
                            <TableCell key={col.field} sx={{ fontWeight: 'bold', bgcolor: '#fbfbfd', color: 'text.secondary' }}>
                                {col.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((item) => (
                        <TableRow
                            key={item.id}
                            hover
                            onClick={() => handleRowClick(item)}
                            selected={selection?.id === item.id}
                            sx={{
                                cursor: 'pointer',
                                transition: '0.2s',
                                '&.Mui-selected': {
                                    bgcolor: 'rgba(255, 152, 0, 0.08) !important',
                                    '&:hover': {
                                        bgcolor: 'rgba(255, 152, 0, 0.12) !important',
                                    }
                                },
                                '&:last-child td, &:last-child th': { border: 0 }
                            }}
                        >
                            {columns.map((col) => (
                                <TableCell key={col.field} sx={col.field === 'name' || col.field === 'username' ? { fontWeight: 500 } : {}}>
                                    {col.field === 'status' ? (
                                        <Chip
                                            label={item[col.field]}
                                            size="small"
                                            sx={{
                                                borderRadius: '8px',
                                                fontWeight: 600,
                                                textTransform: 'capitalize',
                                                bgcolor: item[col.field] === 'active' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(158, 158, 158, 0.1)',
                                                color: item[col.field] === 'active' ? '#2e7d32' : '#757575'
                                            }}
                                        />
                                    ) : col.field === 'password' ? (
                                        '••••••••'
                                    ) : (
                                        item[col.field]
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
