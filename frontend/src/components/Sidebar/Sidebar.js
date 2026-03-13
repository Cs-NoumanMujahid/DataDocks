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
    Snackbar,
    Avatar,
    Alert,
    Typography,
    Divider
} from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EventNoteIcon from '@mui/icons-material/EventNote';

import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useCustomer } from "@/context/CustomerContext";
import { useUser } from "@/context/UserContext";
import AddCustomerDialog from '../Dialogs/AddCustomerDialog';
import EditCustomerDialog from '../Dialogs/EditCustomerDialog';
import DeleteCustomerDialog from '../Dialogs/DeleteConfirmationDialog';
import EditUserDialog from '../Dialogs/EditUserDialog';
import DeleteUserDialog from '../Dialogs/DeleteUserDialog';

export default function Sidebar() {
    const router = useRouter();
    const [openUsers, setOpenUsers] = React.useState(false);
    const [openCustomers, setOpenCustomers] = React.useState(false);
    const [openAddCustomerDialog, setOpenAddCustomerDialog] = React.useState(false);
    const [openEditCustomerDialog, setOpenEditCustomerDialog] = React.useState(false);
    const [openDeleteCustomerDialog, setOpenDeleteCustomerDialog] = React.useState(false);
    const [openEditUserDialog, setOpenEditUserDialog] = React.useState(false);
    const [openDeleteUserDialog, setOpenDeleteUserDialog] = React.useState(false);
    const [snackbar, setSnackbar] = React.useState({ open: false, message: '' });

    const { logout } = useAuth();
    const { selectedCustomer, activeEntityType, setActiveEntityType } = useCustomer();
    const { selectedUser } = useUser();

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    const handleActionClick = (targetEntity, type) => {
        const selection = targetEntity === 'customer' ? selectedCustomer : selectedUser;
        
        // Logic fix: Ensure we are only acting on the active entity type
        if (targetEntity !== activeEntityType) {
            setSnackbar({ open: true, message: `Please switch to ${targetEntity}s to perform this action.` });
            return;
        }

        if (!selection) {
            setSnackbar({ open: true, message: `Please select a ${targetEntity} to ${type}.` });
            return;
        }

        if (targetEntity === 'customer') {
            if (type === 'edit') setOpenEditCustomerDialog(true);
            if (type === 'delete') setOpenDeleteCustomerDialog(true);
        } else {
            if (type === 'edit') setOpenEditUserDialog(true);
            if (type === 'delete') setOpenDeleteUserDialog(true);
        }
    };

    const handleViewSwitch = (entity) => {
        setActiveEntityType(entity);
    };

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
                    src="/logo.webp"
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

                <ListItemButton 
                    sx={{ borderRadius: '12px', mb: 1 }}
                    onClick={() => handleViewSwitch('customer')}
                >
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
                        <ListItemButton 
                            sx={{ pl: 6, borderRadius: '12px' }}
                            onClick={() => handleViewSwitch('customer')}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <VisibilityIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="View Customers" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                        <ListItemButton
                            sx={{ pl: 6, borderRadius: '12px' }}
                            onClick={() => setOpenAddCustomerDialog(true)}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <AddIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Add Customer" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }} onClick={() => handleActionClick('customer', 'edit')}>
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <EditIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Edit Customer" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }} onClick={() => handleActionClick('customer', 'delete')}>
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <DeleteIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Delete Customer" primaryTypographyProps={{ fontSize: '0.85rem' }} />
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
                        <ListItemButton 
                            sx={{ pl: 6, borderRadius: '12px' }}
                            onClick={() => handleViewSwitch('user')}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <VisibilityIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="View Users" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }} onClick={() => handleActionClick('user', 'edit')}>
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <EditIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Edit User" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                        <ListItemButton sx={{ pl: 6, borderRadius: '12px' }} onClick={() => handleActionClick('user', 'delete')}>
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <DeleteIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Delete User" primaryTypographyProps={{ fontSize: '0.85rem' }} />
                        </ListItemButton>
                    </List>
                </Collapse>

                <ListItemButton sx={{ borderRadius: '12px', mb: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <SettingsIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.9rem' }} />
                </ListItemButton>

                <ListItemButton sx={{ borderRadius: '12px', mt: 4 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <LogoutIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '0.9rem' }} onClick={handleLogout} />
                </ListItemButton>
            </List>

            <AddCustomerDialog
                open={openAddCustomerDialog}
                onClose={() => setOpenAddCustomerDialog(false)}
            />
            <EditCustomerDialog
                open={openEditCustomerDialog}
                onClose={() => setOpenEditCustomerDialog(false)}
            />
            <DeleteCustomerDialog
                open={openDeleteCustomerDialog}
                onClose={() => setOpenDeleteCustomerDialog(false)}
            />

            <EditUserDialog
                open={openEditUserDialog}
                onClose={() => setOpenEditUserDialog(false)}
            />
            <DeleteUserDialog
                open={openDeleteUserDialog}
                onClose={() => setOpenDeleteUserDialog(false)}
            />

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity="warning" variant="filled" sx={{ borderRadius: '12px' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}