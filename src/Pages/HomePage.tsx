import { FC } from 'react';

import Navbar from '@/components/NavBar/NavBar';
import { useAuth } from '@/lib/helpers/useAuth';

import Login from './Login';

const HomePage: FC = () => {
    const { currentUser } = useAuth();

    return (
        <>
            {currentUser ? (
                <div>
                    <Navbar />
                </div>
            ) : (
                <Login />
            )}
        </>
    );
};

export default HomePage;
