import { FC, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutation } from 'urql';

import PersonalInfoCard from '@/components/Settings/PersonalInfoCard';
import ProfileHeader from '@/components/Settings/ProfileHeader';
import { useToast } from '@/hooks/use-toast';
import { updateUserSchema, type UpdateUserFormData } from '@/lib/constants/settings';
import type { User } from '@/lib/constants/types';
import { UpdateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { useUser } from '@/lib/helpers/useUser';

const toFormValues = (user: User | null): UpdateUserFormData => ({
    fullname: user?.fullname ?? '',
    email: user?.email ?? '',
    username: user?.username ?? '',
});

const Settings: FC = () => {
    const { currentUser } = useAuth();
    const { user, setUser } = useUser();
    const { toast } = useToast();
    const [, updateUser] = useMutation(UpdateUserDocument);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<UpdateUserFormData>({
        resolver: zodResolver(updateUserSchema),
        defaultValues: toFormValues(user),
    });

    useEffect(() => {
        if (user) {
            reset(toFormValues(user));
        }
    }, [user, reset]);

    const onSubmit = async (data: UpdateUserFormData): Promise<void> => {
        if (!currentUser?.uid) {
            toast({
                toastType: 'error',
                title: 'Error',
                description: 'User not found',
            });

            return;
        }

        const result = await updateUser({
            input: {
                firebaseUser: currentUser.uid,
                username: data.username,
                email: data.email,
                fullname: data.fullname,
            },
        });

        if (result.error) {
            toast({
                toastType: 'error',
                title: 'Error',
                description: result.error.message,
            });
        } else if (result.data?.updateUser) {
            const userData = result.data.updateUser;

            setUser({
                id: userData.id,
                username: userData.username,
                email: userData.email,
                fullname: userData.fullname ?? '',
                firebaseUser: userData.firebaseUser ?? '',
                createdAt: userData.createdAt,
                updatedAt: userData.updatedAt,
            });

            toast({
                toastType: 'success',
                title: 'Success',
                description: 'Your settings have been updated successfully',
            });
            reset(data);
        }
    };

    return (
        <div>
            <ProfileHeader
                displayName={currentUser?.displayName}
                email={user?.email ?? currentUser?.email}
                photoURL={currentUser?.photoURL}
            />

            <div className="grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-2">
                    <PersonalInfoCard
                        register={register}
                        errors={errors}
                        isSubmitting={isSubmitting}
                        handleSubmit={handleSubmit}
                        onValid={onSubmit}
                    />
                </div>
            </div>
        </div>
    );
};

export default Settings;
