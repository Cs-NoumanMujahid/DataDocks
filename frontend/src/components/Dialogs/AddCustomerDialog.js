'use client';

import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Snackbar,
    Alert,
    CircularProgress
} from '@mui/material';
import CustomerForm from '../Forms/CustomerForm';
import { useCustomer } from '@/context/CustomerContext';
import Lottie from 'lottie-react';
import loadingAnimation from '../../../public/loading.json';

/**
 * AddCustomerDialog component.
 * Handles the logic and lifecycle of the "Add Customer" flow.
 */
export default function AddCustomerDialog({ open, onClose }) {
    const { addCustomer } = useCustomer();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        status: 'active'
    });
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

    const handleSubmit = async () => {
        setLoading(true);
        
        // Simulating network delay for consistent UX with login flow
        setTimeout(async () => {
            const res = await addCustomer(formData);
            setLoading(false);
            
            if (res.success) {
                setSnackbar({ open: true, message: 'Customer added successfully!', severity: 'success' });
                setFormData({ name: '', phone: '', status: 'active' });
                // Small delay before closing to let them see the success message if they want, 
                // or just close immediately. Choosing to close after a short delay or stay open.
                // Re-following user requirement: "similar messages have implemented in login"
                // Login redirects. Here we just close.
                setTimeout(onClose, 1000);
            } else {
                setSnackbar({ open: true, message: res.message || 'Failed to add customer.', severity: 'error' });
            }
        }, 1500);
    };

    return (
        <>
            <Dialog 
                open={open} 
                onClose={onClose} 
                fullWidth 
                maxWidth="sm" 
                PaperProps={{ 
                    sx: { borderRadius: '20px', p: 1, position: 'relative' } 
                }}
            >
                {loading && (
                    <Box 
                        sx={{ 
                            position: 'absolute', 
                            top: 0, left: 0, right: 0, bottom: 0, 
                            zIndex: 10, 
                            bgcolor: 'rgba(255,255,255,0.7)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center' 
                        }}
                    >
                        <Box sx={{ width: 200 }}>
                            <Lottie animationData={loadingAnimation} loop={true} />
                        </Box>
                    </Box>
                )}
                
                <DialogTitle sx={{ fontWeight: 'bold', color: '#ff9800', fontSize: '1.5rem' }}>
                    Add New Customer
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                        Please provide the customer's contact information and current status.
                    </Typography>
                    <CustomerForm formData={formData} handleChange={handleChange} />
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button 
                        onClick={onClose} 
                        sx={{ borderRadius: '12px', color: 'text.secondary', fontWeight: 600 }}
                        disabled={loading}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        disabled={loading}
                        sx={{
                            borderRadius: '12px',
                            bgcolor: '#ff9800',
                            fontWeight: 600,
                            '&:hover': { bgcolor: '#e68a00' },
                            boxShadow: '0 4px 12px rgba(255, 152, 0, 0.3)'
                        }}
                    >
                        Add Customer
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', borderRadius: '12px' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}
