import { LangToggle } from "@/component/Layout/LangToggle.tsx";
import { UserContainer } from "@/component/Layout/User.tsx";
import { ThemeQuickToggle } from "@/component/Theme/ThemeCustomizer.tsx";
import { useLayoutStore } from "@/global/Layout/layoutStore.ts";
import { Brightness4, Brightness7, Menu } from "@mui/icons-material";
import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import React from "react";
import { useTranslation } from "react-i18next";
// import clsx from 'clsx';

interface HeaderProps {
    handleDrawerToggle: () => void;
    mode: "light" | "dark";
    onThemeToggle: () => void;
    drawerWidth: number;
    isDragging?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
    handleDrawerToggle,
    mode,
    onThemeToggle,
    drawerWidth,
    isDragging = false,
}) => {
    // const { sidebarOpen } = useLayoutStore();
    let sidebarOpen = false;
    const theme = useTheme();
    const { t } = useTranslation();
    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                ml: sidebarOpen ? drawerWidth : 0,
                width: sidebarOpen ? `calc(100% - ${drawerWidth}px)` : "100%",
                transition: theme.transitions.create(["margin", "width"], {
                    easing: theme.transitions.easing.easeOut,
                    duration: theme.transitions.duration.enteringScreen,
                }),
            }}
            className={isDragging ? "rounded-tl-2xl rounded-bl-2xl" : ""}
        >
            <Toolbar>
                <Typography
                    variant="h6"
                    noWrap
                    component="div"
                    sx={{ flexGrow: 1 }}
                >
                    边缘の小说
                </Typography>
            </Toolbar>
        </AppBar>
    );
};
