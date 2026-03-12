'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';

export default function SubHeader() {
    return (
        <Box sx={{ bgcolor: '#f3f4ff', px: 4, py: 2, borderBottom: '1px solid #eef0f7' }}>
            <Typography sx={{ color: '#8b8da9', fontSize: '0.75rem', fontWeight: 500, mb: 0.5 }}>
                DataDocks / Dashboard
            </Typography>
            <Typography variant="h5" sx={{ color: '#2d3359', fontWeight: 700 }}>
                Data Security & Privacy
            </Typography>
        </Box>
    );
}
