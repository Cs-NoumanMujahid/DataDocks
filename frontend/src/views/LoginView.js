'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    Box, Typography, TextField, Button, Divider,
    IconButton, InputAdornment, Snackbar, Alert
} from '@mui/material';
import { Visibility, VisibilityOff, Google, Apple, Facebook } from '@mui/icons-material';
import { validateEmail } from '@/utils/validateEmail';
import Lottie from 'lottie-react';
import yogaAnimation from '../../public/yoga-developer.json';
import loadingAnimation from '../../public/loading.json';

export default function LoginView() {
    const router = useRouter();
    const { login, register } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({ username: '', email: '', password: '' });

    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(async () => {
            if (isLogin) {
                const res = await login(formData.email, formData.password);
                if (res.success) {
                    setSnackbar({ open: true, message: 'Login successful!', severity: 'success' });
                    router.push('/datadock');
                } else {
                    setSnackbar({ open: true, message: res.message, severity: 'error' });
                }
            } else {
                if (!validateEmail(formData.email)) {
                    setSnackbar({ open: true, message: 'Please enter a valid email address.', severity: 'error' });
                    setLoading(false);
                    return;
                }
                const res = await register(formData.username, formData.email, formData.password);
                if (res.success) {
                    setSnackbar({ open: true, message: 'Registration successful! Please login.', severity: 'success' });
                    setIsLogin(true);
                    setFormData({ username: '', email: '', password: '' });
                } else {
                    setSnackbar({ open: true, message: res.message, severity: 'error' });
                }
            }
            setLoading(false);
        }, 1500);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh" bgcolor="#f5f5f5">
                <Box width={300}>
                    <Lottie animationData={loadingAnimation} loop={true} />
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5', p: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, maxWidth: 1000, width: '100%', bgcolor: '#fff', borderRadius: 4, overflow: 'hidden', boxShadow: 3 }}>

                {/* Left Side: Form */}
                <Box sx={{ flex: 1, p: { xs: 4, md: 8 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        {isLogin ? 'Welcome back!' : 'Create an Account'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={4}>
                        {isLogin
                            ? "Simplify your workflow and boost your productivity with Data Dock. Get started for free."
                            : "Join Data Dock to organize your workflow and boost productivity."}
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="username"
                                variant="outlined"
                                margin="normal"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 8 } }}
                            />
                        )}
                        <TextField
                            fullWidth
                            label="Email or Username"
                            name="email"
                            variant="outlined"
                            margin="normal"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 8 } }}
                            InputLabelProps={{ shrink: true }}
                        />
                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            variant="outlined"
                            margin="normal"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 8 } }}
                            InputLabelProps={{ shrink: true }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {isLogin && (
                            <Box display="flex" justifyContent="flex-end" mt={1} mb={2}>
                                <Typography variant="body2" sx={{ cursor: 'pointer', fontWeight: 500 }}>
                                    Forgot Password?
                                </Typography>
                            </Box>
                        )}

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: isLogin ? 1 : 3, mb: 2, bgcolor: '#000', color: '#fff', borderRadius: 8, py: 1.5, textTransform: 'none', fontSize: '1rem', '&:hover': { bgcolor: '#333' } }}
                        >
                            {isLogin ? 'Login' : 'Sign Up'}
                        </Button>

                        <Divider sx={{ my: 3, '&::before, &::after': { borderColor: '#e0e0e0' } }}>
                            <Typography variant="body2" color="text.secondary">or continue with</Typography>
                        </Divider>

                        <Box display="flex" justifyContent="center" gap={2} mb={4} >
                            <IconButton sx={{ bgcolor: '#000', color: '#fff', '&:hover': { bgcolor: '#333' } }}><Google /></IconButton>
                            <IconButton sx={{ bgcolor: '#000', color: '#fff', '&:hover': { bgcolor: '#333' } }}><Apple /></IconButton>
                            <IconButton sx={{ bgcolor: '#000', color: '#fff', '&:hover': { bgcolor: '#333' } }}><Facebook /></IconButton>
                        </Box>

                        <Typography variant="body2" align="center">
                            {isLogin ? 'Not a member? ' : 'Already a member? '}
                            <Typography
                                component="span"
                                variant="body2"
                                color="success.main"
                                sx={{ cursor: 'pointer', fontWeight: 'bold' }}
                                onClick={() => setIsLogin(!isLogin)}
                            >
                                {isLogin ? 'Register now' : 'Login now'}
                            </Typography>
                        </Typography>
                    </form>
                </Box>

                {/* Right Side: Image/Animation */}
                <Box sx={{ flex: 1, bgcolor: '#f0fdf4', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 4, m: 2, borderRadius: 4 }}>
                    <Box sx={{ width: '80%', maxWidth: 400 }}>
                        <Lottie animationData={yogaAnimation} loop={true} />
                    </Box>
                    <Typography variant="h6" fontWeight="bold" align="center" mt={4} sx={{ color: '#333' }}>
                        Make your work easier and organized with Data Dock
                    </Typography>
                </Box>

            </Box>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
