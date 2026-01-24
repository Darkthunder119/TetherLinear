import { FC, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutation } from 'urql';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UpdateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { useUser } from '@/lib/helpers/useUser';

const updateUserSchema = z.object({
    username: z.string().min(1, 'Username is required').max(50, 'Username must be 50 characters or less'),
    email: z.string().email('Invalid email address'),
    fullname: z.string().min(1, 'Full name is required').max(100, 'Full name must be 100 characters or less'),
});

type UpdateUserFormData = z.infer<typeof updateUserSchema>;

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
        defaultValues: {
            username: user?.username || '',
            email: user?.email || '',
            fullname: user?.fullname || '',
        },
    });

    // Reset form when user data arrives
    useEffect(() => {
        if (user) {
            reset({
                username: user.username || '',
                email: user.email || '',
                fullname: user.fullname || '',
            });
        }
    }, [user, reset]);

    const onSubmit = async (data: UpdateUserFormData) => {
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
            // Update context with new data
            const userData = result.data.updateUser;

            setUser({
                id: userData.id,
                username: userData.username,
                email: userData.email,
                fullname: userData.fullname || '',
                firebaseUser: userData.firebaseUser || '',
                createdAt: userData.createdAt,
                updatedAt: userData.updatedAt,
            });

            toast({
                toastType: 'success',
                title: 'Success',
                description: 'Your user settings have been updated successfully',
            });
            reset(data);
        }
    };

    return (
        <div className="p-8 max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Update your profile information</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Username</label>
                            <input
                                type="text"
                                {...register('username')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-tetherBlue"
                                placeholder="Enter username"
                            />
                            {errors.username && (
                                <span className="text-red-500 text-sm mt-1 block">{errors.username.message}</span>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Email</label>
                            <input
                                type="email"
                                {...register('email')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-tetherBlue"
                                placeholder="Enter email"
                            />
                            {errors.email && (
                                <span className="text-red-500 text-sm mt-1 block">{errors.email.message}</span>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Full Name</label>
                            <input
                                type="text"
                                {...register('fullname')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-tetherBlue"
                                placeholder="Enter full name"
                            />
                            {errors.fullname && (
                                <span className="text-red-500 text-sm mt-1 block">{errors.fullname.message}</span>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-tetherBlue hover:bg-tetherDarkBlue"
                        >
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Settings;
