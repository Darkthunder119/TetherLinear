import { FC } from 'react';

import { Outlet } from 'react-router-dom';

const AppLayout: FC = () => (
    <div className="bg-surface min-h-screen">
        <Outlet />
    </div>
);

export default AppLayout;
