import { FC } from 'react';

import AppLayout from '@/components/Layout/AppLayout';
import { useAuth } from '@/lib/helpers/useAuth';

import Login from './Login';

const HomePage: FC = () => {
    const { currentUser } = useAuth();

    return <>{currentUser ? <AppLayout /> : <Login />}</>;
};

export default HomePage;
