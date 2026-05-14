import { getAnalytics, logEvent } from 'firebase/analytics';
import { Client, OperationResult } from 'urql';

import type { ToastFunction } from '@/hooks/use-toast';
import type { User } from '@/lib/constants/types';
import type { CreateUserMutation, CreateUserMutationVariables } from '@/lib/graphql/generated/graphql';
import { GetUserDocument } from '@/lib/graphql/generated/graphql';

interface HandleCreateUserParams {
    toast: ToastFunction;
    navigate: (path: string) => void;
    setUser: (user: User | null) => void;
    signOut: () => Promise<void>;
}

export const handleCreateUser =
    ({ toast, navigate, setUser, signOut }: HandleCreateUserParams) =>
    async (
        client: Client,
        createUser: (variables: CreateUserMutationVariables) => Promise<OperationResult<CreateUserMutation>>,
        firebaseUser: string,
        email: string,
        displayName: string | null,
    ) => {
        const analytics = getAnalytics();
        // Check if user already exists
        const userCheckResult = await client
            .query(GetUserDocument, {
                firebaseUser,
            })
            .toPromise();

        if (userCheckResult.error?.message) {
            toast({
                toastType: 'error',
                title: 'Error',
                description: userCheckResult.error.message,
            });
            await signOut();
            navigate('/');

            return;
        }

        if (userCheckResult.data?.user) {
            // User exists, welcome them back
            const userData = userCheckResult.data.user;

            setUser({
                id: userData.id,
                username: userData.username,
                email: userData.email,
                fullname: userData?.fullname || '',
                firebaseUser: userData?.firebaseUser || '',
                createdAt: userData.createdAt,
                updatedAt: userData.updatedAt,
            });
            toast({
                toastType: 'success',
                title: 'Welcome Back!',
                description: `Welcome back, ${userData.fullname || displayName || 'User'}!`,
            });

            logEvent(analytics, 'user_login', {
                method: 'firebase',
            });
            navigate('/dashboard');

            return;
        }

        // User doesn't exist, create them
        const result = await createUser({
            input: {
                firebaseUser,
                email,
            },
        });

        if (result.error?.message) {
            toast({
                toastType: 'error',
                title: 'Error',
                description: result.error.message,
            });
            await signOut();
            navigate('/');
        } else if (result.data?.createUser) {
            // Store the newly created user
            const userData = result.data.createUser;

            setUser({
                id: userData.id,
                username: userData.username,
                email: userData.email,
                fullname: userData?.fullname || '',
                firebaseUser: userData?.firebaseUser || '',
                createdAt: userData.createdAt,
                updatedAt: userData.updatedAt,
            });
            toast({
                toastType: 'success',
                title: 'Success',
                description: `User created successfully, welcome ${displayName || 'User'}!`,
            });
            logEvent(analytics, 'user_signup_created', {
                method: 'firebase',
            });
            navigate('/dashboard');
        }
    };
