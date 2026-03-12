'use client';

import * as React from 'react';
import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
    ListSubheader,
    Avatar,
    Typography,
    Divider
} from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import CreateIcon from '@mui/icons-material/Create';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EventNoteIcon from '@mui/icons-material/EventNote';
import ArticleIcon from '@mui/icons-material/Article';
import LogoutIcon from '@mui/icons-material/Logout';
import ReceiptIcon from '@mui/icons-material/Receipt';

export default function Sidebar() {
    const [openUsers, setOpenUsers] = React.useState(false);
    const [openCustomers, setOpenCustomers] = React.useState(false);

    return (
        <Box
            sx={{
                width: 280,
                bgcolor: '#f8f9fa',
                borderRadius: '20px',
                p: 2,
                height: 'fit-content',
                display: 'flex',
                flexDirection: 'column',
                gap: 2
            }}
        >
            {/* User Profile Area */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2 }}>
                <Avatar
                    alt="Jessica M."
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
                    sx={{ width: 80, height: 80, mb: 1.5, border: '4px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                />
                <Typography variant="subtitle1" fontWeight="bold">DataDocks</Typography>
            </Box>

            <Divider sx={{ mb: 1 }} />

            <List component="nav" sx={{ width: '100%' }}>
                <ListItemButton
                    sx={{
                        borderRadius: '12px',
                        mb: 1,
                        bgcolor: 'rgba(255, 152, 0, 0.1)',
                        color: '#ff9800',
                        '&:hover': { bgcolor: 'rgba(255, 152, 0, 0.2)' }
                    }}
                >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                        <EventNoteIcon />
                    </ListItemIcon>
                    <ListItemText primary="Mark your Edits" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
                </ListItemButton>

                <ListItemButton sx={{ borderRadius: '12px', mb: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <DashboardIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                </ListItemButton>

                <ListItemButton onClick={() => setOpenCustomers(!openCustomers)} sx={{ borderRadius: '12px', mb: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <GroupsIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Customers" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                    {openCustomers ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={openCustomers} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }}>
                            <ListItemText primary="Manage" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                    </List>
                </Collapse>

                <ListItemButton onClick={() => setOpenUsers(!openUsers)} sx={{ borderRadius: '12px', mb: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <PersonIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Users" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                    {openUsers ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={openUsers} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }}>
                            <ListItemText primary="Management" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                    </List>
                </Collapse>

                <ListItemButton sx={{ borderRadius: '12px', mb: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <ReceiptIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Invoice" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                </ListItemButton>

                <ListItemButton sx={{ borderRadius: '12px', mt: 4 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <LogoutIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                </ListItemButton>
            </List>
        </Box>
    );
}