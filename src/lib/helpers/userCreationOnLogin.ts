import { OperationResult } from 'urql';

import type { ToastFunction } from '@/hooks/use-toast';
import type { CreateUserMutation, CreateUserMutationVariables } from '@/lib/graphql/generated/graphql';

interface HandleCreateUserParams {
    toast: ToastFunction;
    navigate: (path: string) => void;
}

export const handleCreateUser =
    ({ toast, navigate }: HandleCreateUserParams) =>
    async (
        createUser: (variables: CreateUserMutationVariables) => Promise<OperationResult<CreateUserMutation>>,
        firebaseUser: string,
        email: string,
        displayName: string | null,
    ) => {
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
