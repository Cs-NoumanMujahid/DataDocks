"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Badge,
    Container,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AccountCircleOutlineIcon from "@mui/icons-material/AccountCircleOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function Header() {
    const router = useRouter();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    const navItems = [
        { label: "Help now", href: "#" },
        { label: "Testimonials", href: "#" },
        { label: "How it works", href: "#" },
        { label: "FAQ", href: "#" },
    ];

    return (
        <AppBar
            position="static"
            color="transparent"
            elevation={0}
            sx={{ borderBottom: "1px solid #f0f0f0", bgcolor: "#fff", py: 0.5 }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>

                    {/* Left Group: Logo and Nav Links */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Typography
                            variant="h5"
                            noWrap
                            component="a"
                            href="/datadock"
                            sx={{
                                display: "flex",
                                fontWeight: 800,
                                letterSpacing: "-0.5px",
                                color: "#000",
                                textDecoration: "none",
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "1.5rem",
                            }}
                        >
                            DataDocks
                        </Typography>

                        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.label}
                                    href={item.href}
                                    sx={{
                                        color: "#555",
                                        textTransform: "none",
                                        fontSize: "0.95rem",
                                        fontWeight: 500,
                                        p: 0,
                                        minWidth: 'auto',
                                        "&:hover": { color: "#000", bgcolor: "transparent" },
                                    }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </Box>
                    </Box>

                    {/* Right Group: Icons and Logout */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <IconButton sx={{ color: "#000" }}>
                            <Badge
                                badgeContent={1}
                                color="warning"
                                sx={{
                                    "& .MuiBadge-badge": {
                                        fontSize: "0.65rem",
                                        height: 16,
                                        minWidth: 16,
                                    },
                                }}
                            >
                                <NotificationsNoneIcon fontSize="medium" />
                            </Badge>
                        </IconButton>

                        {/* Currency Dropdown Placeholder */}
                        <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', px: 1, py: 0.5, display: 'flex', alignItems: 'center', cursor: 'pointer', gap: 0.5 }}>
                            <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>USD</Typography>
                            <KeyboardArrowDownIcon sx={{ fontSize: '1.2rem', color: '#555' }} />
                        </Box>

                        <IconButton sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', p: 0.5, color: '#000' }}>
                            <AccountCircleOutlineIcon fontSize="medium" />
                        </IconButton>

                        <Button
                            variant="contained"
                            onClick={handleLogout}
                            sx={{
                                ml: 1,
                                bgcolor: "#1a1a1a",
                                color: "#fff",
                                textTransform: "none",
                                borderRadius: "4px",
                                px: 3,
                                py: 1,
                                fontWeight: 600,
                                fontSize: "0.85rem",
                                "&:hover": { bgcolor: "#333" },
                            }}
                        >
                            LOGOUT
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}


