import { Client, OperationResult } from 'urql';

import type { ToastFunction } from '@/hooks/use-toast';
import type { CreateUserMutation, CreateUserMutationVariables } from '@/lib/graphql/generated/graphql';
import { GetUserDocument } from '@/lib/graphql/generated/graphql';

interface HandleCreateUserParams {
    toast: ToastFunction;
    navigate: (path: string) => void;
}

export const handleCreateUser =
    ({ toast, navigate }: HandleCreateUserParams) =>
    async (
        client: Client,
        createUser: (variables: CreateUserMutationVariables) => Promise<OperationResult<CreateUserMutation>>,
        firebaseUser: string,
        email: string,
        displayName: string | null,
    ) => {
        // Check if user already exists
        const userCheckResult = await client
            .query(GetUserDocument, {
                firebaseUser,
            })
            .toPromise();

        if (userCheckResult.data?.user) {
            // User exists, welcome them back
            toast({
                toastType: 'success',
                title: 'Welcome Back!',
                description: `Welcome back, ${userCheckResult.data.user.fullname || displayName || 'User'}!`,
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
        } else {
            toast({
                toastType: 'success',
                title: 'Success',
                description: `User created successfully, welcome ${displayName || 'User'}!`,
            });
        }

        navigate('/dashboard');
    };
