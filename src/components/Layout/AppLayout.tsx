import { FC } from 'react';

import { Outlet } from 'react-router-dom';

import NavBar from '@/components/NavBar/NavBar';

const AppLayout: FC = () => (
        <NavBar>
            <Outlet />
        </NavBar>
    );

export default AppLayout;
