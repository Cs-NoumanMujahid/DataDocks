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
    Alert
} from '@mui/material';
import { useUser } from '@/context/UserContext';
import Lottie from 'lottie-react';
import loadingAnimation from '../../../public/loading.json';

export default function DeleteUserDialog({ open, onClose }) {
    const { deleteUser, selectedUser, setSelectedUser } = useUser();
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

    const handleSubmit = async () => {
        setLoading(true);

        setTimeout(async () => {
            const res = await deleteUser(selectedUser.id);
            setLoading(false);

            if (res.success) {
                setSnackbar({ open: true, message: 'User deleted successfully!', severity: 'success' });
                setSelectedUser(null);
                setTimeout(onClose, 1000);
            } else {
                setSnackbar({ open: true, message: res.message || 'Failed to delete user.', severity: 'error' });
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
                    Delete User
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                        Are you sure you want to delete this user?
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={onClose} sx={{ borderRadius: '12px', color: 'text.secondary', fontWeight: 600 }} disabled={loading}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        disabled={loading}
                        sx={{
                            borderRadius: '12px', bgcolor: '#ff9800', fontWeight: 600,
                            '&:hover': { bgcolor: '#e68a00' },
                            boxShadow: '0 4px 12px rgba(255, 152, 0, 0.3)'
                        }}
                    >
                        Delete User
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
