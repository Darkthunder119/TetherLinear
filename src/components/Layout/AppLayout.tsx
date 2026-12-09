import { FC } from 'react';

import { Outlet, useMatches } from 'react-router-dom';

import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';

interface RouteHandle {
    title?: string;
}

const AppLayout: FC = () => {
    const matches = useMatches();
    const title = matches.reduce((current, match) => {
        const handle = match.handle as RouteHandle | undefined;

        return handle?.title ?? current;
    }, '');

    // TODO: Responsive exercise - authenticated shell, settings, and board are desktop-only by design.
    return (
        <div className="min-h-screen min-w-[1280px] bg-surface">
            <Sidebar />
            <TopBar title={title} />
            <main className="ml-64 px-8 pt-24 pb-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
