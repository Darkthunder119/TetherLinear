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

    return (
        <div className="min-h-screen bg-surface">
            <Sidebar />
            <TopBar title={title} />
            <main className="ml-0 px-6 pt-24 pb-8 md:ml-64 md:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
