import { createContext, FC, ReactNode, useState, useEffect } from 'react';

import { useClient } from 'urql';

import type { User } from '@/lib/constants/types';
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
    const { currentUser } = useAuth();
    const client = useClient();

    useEffect(() => {
        const fetchUser = async () => {
            if (!currentUser?.uid) {
                setUser(null);

                return;
            }

            try {
                const result = await client
                    .query(GetUserDocument, {
                        firebaseUser: currentUser.uid,
                    })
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
    }, [currentUser?.uid, client]);

    return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};
