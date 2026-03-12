'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import Header from '@/components/Header/Header';
import SubHeader from '@/components/SubHeader/SubHeader';
import Sidebar from '@/components/Sidebar/Sidebar';

export default function DashboardView() {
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

                {/* Main Content Area */}
                <Box sx={{ flexGrow: 1, p: 4, display: 'flex', bgcolor: '#fff' }}>
                    {/* Sidebar */}
                    <Sidebar />

                    {/* Content Placeholder */}
                    <Box sx={{ flexGrow: 1, ml: 4, bgcolor: '#fbfbfd', borderRadius: '20px', border: '1px solid #f0f0f0' }}>
                        {/* Right side content will go here */}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
