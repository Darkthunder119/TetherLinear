import { createContext, FC, ReactNode, useState, useEffect } from 'react';

import { useClient } from 'urql';

import type { User } from '@/lib/constants/types';
import { DEV_USER_UPDATED_EVENT, isDevSessionActive } from '@/lib/dev/devAuthStore';
import { GetUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';

interface UserContextType {
    user: User | null;
    setUser: (user: User | null) => void;
}

export const UserContext = createContext<UserContextType | null>(null);

interface UserProviderProps {
    children: ReactNode;
}

export const UserProvider: FC<UserProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [devUserVersion, setDevUserVersion] = useState(0);
    const { currentUser } = useAuth();
    const client = useClient();

    useEffect(() => {
        if (!import.meta.env.DEV) {
            return;
        }

        const handleDevUserUpdated = () => {
            setDevUserVersion((prev) => prev + 1);
        };

        window.addEventListener(DEV_USER_UPDATED_EVENT, handleDevUserUpdated);

        return () => {
            window.removeEventListener(DEV_USER_UPDATED_EVENT, handleDevUserUpdated);
        };
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            if (!currentUser?.uid) {
                setUser(null);

                return;
            }

            try {
                const useNetworkOnly = import.meta.env.DEV && isDevSessionActive();
                const result = await client
                    .query(
                        GetUserDocument,
                        {
                            firebaseUser: currentUser.uid,
                        },
                        useNetworkOnly ? { requestPolicy: 'network-only' } : undefined,
                    )
                    .toPromise();

                if (result.data?.user) {
                    const userData = result.data.user;

                    setUser({
                        id: userData.id,
                        username: userData.username,
                        email: userData.email,
                        fullname: userData.fullname || '',
                        firebaseUser: userData.firebaseUser || '',
                        createdAt: userData.createdAt,
                        updatedAt: userData.updatedAt,
                    });
                }
            } catch (error) {
                console.error('Failed to fetch user:', error);
                setUser(null);
            }
        };

        fetchUser();
    }, [currentUser?.uid, client, devUserVersion]);

    return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};
