import { Header } from "@component/Layout/BookLayoutHeader.tsx";
import { Sidebar } from "@component/Layout/Sidebar.tsx";
import { Menu, useMediaQuery } from "@mui/material";
import React, { ReactNode, useEffect, useState } from "react";
// import { Box } from "@mui/material";
import { appStore } from "@/global/appStore.ts";
import { useLayoutStore } from "@/global/Layout/layoutStore.ts";
import { buildBookNavigation, NavigationItem } from "@/util/chapters.ts";

interface BookReadLayoutProps {
    bookId: string;
    chapterId: string;
    children: ReactNode;
}

export const BookReadLayout: React.FC<BookReadLayoutProps> = ({ children, bookId, chapterId }) => {
    const isMobile = useMediaQuery("(max-width:960px)");
    const { sidebarOpen, drawerWidth, toggleSidebar, closeSidebar } = useLayoutStore();

    const handleDrawerToggle = () => {
        toggleSidebar();
    };

    const mode = appStore((state: any) => state.theme);
    function toggleTheme() {
        appStore.setState({ theme: mode === "light" ? "dark" : "light" });
    }

    const [navigation, setNavigation] = useState<NavigationItem[]>([]);

    useEffect(() => {
        // ANCHOR 获取目录
        const getNavigation = async () => {
            const navigation = await buildBookNavigation(bookId);
            console.log("navigation", navigation);
            setNavigation(navigation);
        };
        getNavigation();
    }, [bookId]);

    return (
        <div className="flex min-h-screen">
            <Header
                handleDrawerToggle={handleDrawerToggle}
                mode={mode}
                onThemeToggle={toggleTheme}
                drawerWidth={drawerWidth}
                text={bookId}
                link={`/`}
            />

            <Sidebar
                onClose={() => isMobile && closeSidebar()}
                handleDrawerToggle={handleDrawerToggle}
                noScrollBar={false}
                onOverflowx={true}
                onOverflowy={true}
                NAVIGATION={navigation}
            />

            <main
                className="flex-grow pt-16 transition-all duration-300"
                style={{
                    width: `calc(100% - ${!isMobile && sidebarOpen ? drawerWidth : 0}px)`,
                }}
            >
                {children}
            </main>
        </div>
    );
};
