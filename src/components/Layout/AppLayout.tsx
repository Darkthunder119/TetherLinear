import { FC, useEffect, useState } from 'react';

import { Outlet, useLocation, useMatches } from 'react-router-dom';

import MobileSidebar from '@/components/Sidebar/MobileSidebar';
import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';

interface RouteHandle {
    title?: string;
}

const AppLayout: FC = () => {
    const matches = useMatches();
    const location = useLocation();
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [lastPathname, setLastPathname] = useState(location.pathname);

    const title = matches.reduce((current, match) => {
        const handle = match.handle as RouteHandle | undefined;

        return handle?.title ?? current;
    }, '');

    if (location.pathname !== lastPathname) {
        setLastPathname(location.pathname);
        setMobileNavOpen(false);
    }

    useEffect(() => {
        const desktopQuery = window.matchMedia('(min-width: 768px)');
        const handleChange = (event: MediaQueryListEvent): void => {
            if (event.matches) {
                setMobileNavOpen(false);
            }
        };

        desktopQuery.addEventListener('change', handleChange);

        return () => desktopQuery.removeEventListener('change', handleChange);
    }, []);

    return (
        <div className="min-h-screen bg-surface">
            <Sidebar />
            <MobileSidebar open={mobileNavOpen} onOpenChange={setMobileNavOpen} />
            <TopBar title={title} menuOpen={mobileNavOpen} onMenuClick={() => setMobileNavOpen(true)} />
            <main className="px-4 pt-24 pb-8 sm:px-6 md:ml-64 md:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
