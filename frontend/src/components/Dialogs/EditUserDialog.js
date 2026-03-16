'use client';

import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Snackbar,
    Alert,
    CircularProgress
} from '@mui/material';
import { useUser } from '@/context/UserContext';
import { validateEmail } from '@/utils/validateEmail';
import Lottie from 'lottie-react';
import loadingAnimation from '../../../public/loading.json';

export default function EditUserDialog({ open, onClose }) {
    const { selectedUser, updateUser } = useUser();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        status: 'active'
    });
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    useEffect(() => {
        if (selectedUser) {
            setFormData({
                username: selectedUser.username || '',
                email: selectedUser.email || '',
                password: selectedUser.password || '',
                status: selectedUser.status || 'active'
            });
        }
    }, [selectedUser]);

    const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!validateEmail(formData.email)) {
            setSnackbar({ open: true, message: 'Please enter a valid email address.', severity: 'error' });
            setLoading(false);
            return;
        }

        // Simulation for loading feel
        setTimeout(async () => {
            const res = await updateUser(selectedUser.id, formData);
            setLoading(false);

            if (res.success) {
                setSnackbar({ open: true, message: 'User updated successfully!', severity: 'success' });
                setTimeout(onClose, 1000);
            } else {
                setSnackbar({ open: true, message: res.message || 'Failed to update user.', severity: 'error' });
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
                    <Box sx={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        zIndex: 10, bgcolor: 'rgba(255,255,255,0.7)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Box sx={{ width: 200 }}>
                            <Lottie animationData={loadingAnimation} loop={true} />
                        </Box>
                    </Box>
                )}

                <DialogTitle sx={{ fontWeight: 'bold', color: '#ff9800', fontSize: '1.5rem' }}>
                    Edit User
                </DialogTitle>
                <form onSubmit={handleSubmit}>
                    <DialogContent>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 1 }}>
                            <TextField
                                label="Username"
                                name="username"
                                fullWidth
                                value={formData.username}
                                onChange={handleChange}
                                variant="outlined"
                                required
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                fullWidth
                                value={formData.email}
                                onChange={handleChange}
                                variant="outlined"
                                required
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                            <TextField
                                label="Password"
                                name="password"
                                type="password"
                                fullWidth
                                value={formData.password}
                                onChange={handleChange}
                                variant="outlined"
                                required
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button onClick={onClose} sx={{ borderRadius: '12px', color: 'text.secondary', fontWeight: 600 }}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={loading}
                            sx={{
                                borderRadius: '12px', bgcolor: '#ff9800', fontWeight: 600,
                                '&:hover': { bgcolor: '#e68a00' },
                                boxShadow: '0 4px 12px rgba(255, 152, 0, 0.3)'
                            }}
                        >
                            Update User
                        </Button>
                    </DialogActions>
                </form>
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
