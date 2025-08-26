import { ThemeProvider } from "@mui/material";
import { Route, Router, Switch } from "wouter";

// Pages
import { Home } from "@/page/Home.tsx";
import { NotFoundContainer } from "@/page/NotFound.tsx";

// Book – Read
import { BookReadLayout } from "@/layout/BookReadLayout.tsx";
import { BookReadChapterPage } from "@/page/Book/ChapterPage.tsx";
// Misc
import { MainLayout } from "@/layout/MainLayout.tsx";

// TODO 删除 ThemeProvider

/**
 * IMPORTANT – Flattened routing
 * Each <Route> is now a direct child of <Switch>.
 * We wrap the actual page inside the desired Layout **inside** the render
 * callback, so <Switch> can correctly evaluate the path instead of matching
 * an always-truthy Layout component first.
 */
export default (
    <Router>
        <ThemeProvider theme={{}}>
            <Switch>
                {/* ANCHOR Home */}
                <Route path="/">
                    <MainLayout>
                        <Home.Container />
                    </MainLayout>
                </Route>
                {/* ANCHOR Book */}
                <Route path="/book/:bookId/read/:chapterId">
                    {({ bookId, chapterId }) => (
                        <BookReadLayout bookId={bookId} chapterId={chapterId}>
                            <BookReadChapterPage bookId={bookId} chapterId={chapterId} />
                        </BookReadLayout>
                    )}
                </Route>

                {/* ANCHOR404 fallback */}
                <Route>
                    <NotFoundContainer />
                </Route>
            </Switch>
        </ThemeProvider>
    </Router>
);
