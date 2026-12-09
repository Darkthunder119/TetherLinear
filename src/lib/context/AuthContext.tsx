import { useState, useEffect, createContext, FC, ReactNode } from 'react';

import { User, GoogleAuthProvider, GithubAuthProvider, signInWithPopup, Auth } from 'firebase/auth';

import { LoadingSpinner } from '@/components/ui/spinner';
import { useToast } from '@/hooks/use-toast';
import {
    DEV_USER_UPDATED_EVENT,
    endDevSession,
    getDevFirebaseUser,
    isDevSessionActive,
    startDevSession,
} from '@/lib/dev/devAuthStore';

import auth from '../firebase';

type AuthContextType = {
    currentUser: User | null;
    signIn: (auth: Auth, provider: string) => Promise<User | null>;
    signInDev: () => Promise<User | null>;
    signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
    children: ReactNode;
}

const returnedProvider = (provider: string) => {
    switch (provider) {
        case 'GOOGLE':
            return new GoogleAuthProvider();
        default:
            return new GithubAuthProvider();
    }
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(() =>
        import.meta.env.DEV && isDevSessionActive() ? getDevFirebaseUser() : null,
    );
    const [loading, setLoading] = useState(() => !(import.meta.env.DEV && isDevSessionActive()));
    const { toast } = useToast();

    useEffect(() => {
        const handleDevUserUpdated = () => {
            if (import.meta.env.DEV && isDevSessionActive()) {
                setCurrentUser(getDevFirebaseUser());
            }
        };

        if (import.meta.env.DEV) {
            window.addEventListener(DEV_USER_UPDATED_EVENT, handleDevUserUpdated);
        }

        const unsubscribe = auth.onAuthStateChanged((user: User | null) => {
            if (import.meta.env.DEV && isDevSessionActive()) {
                setCurrentUser(getDevFirebaseUser());
                setLoading(false);

                return;
            }

            setCurrentUser(user);
            setLoading(false);
        });

        return () => {
            unsubscribe();

            if (import.meta.env.DEV) {
                window.removeEventListener(DEV_USER_UPDATED_EVENT, handleDevUserUpdated);
            }
        };
    }, []);

    const signIn = async (auth: Auth, provider: string): Promise<User | null> => {
        try {
            const result = await signInWithPopup(auth, returnedProvider(provider));

            if (import.meta.env.DEV && isDevSessionActive()) {
                endDevSession();
            }

            setCurrentUser(result.user);

            return result.user;
        } catch (error) {
            toast({
                title: 'An Error Occurred!',
                description: `${error}`,
            });

            return null;
        }
    };

    const signInDev = async (): Promise<User | null> => {
        if (!import.meta.env.DEV) {
            return null;
        }

        const devUser = startDevSession();

        setCurrentUser(devUser);

        return devUser;
    };

    const signOut = async (): Promise<void> => {
        try {
            if (import.meta.env.DEV && isDevSessionActive()) {
                endDevSession();
                setCurrentUser(null);

                return;
            }

            await auth.signOut();
        } catch (error) {
            toast({
                title: 'An Error Occurred!',
                description: `${error}`,
            });
        }
    };

    return (
        <AuthContext.Provider value={{ currentUser, signIn, signInDev, signOut }}>
            {loading ? (
                <div className="w-screen h-screen flex items-center justify-center">
                    <LoadingSpinner />
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};
