import { FC, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutation } from 'urql';
import { z } from 'zod';

import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UpdateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { useUser } from '@/lib/helpers/useUser';

const updateUserSchema = z.object({
    fullname: z.string().min(1, 'Full name is required').max(100, 'Full name must be 100 characters or less'),
    email: z.string().email('Invalid email address'),
    username: z.string().min(1, 'Username is required').max(50, 'Username must be 50 characters or less'),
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
            fullname: user?.fullname || '',
            email: user?.email || '',
            username: user?.username || '',
        },
    });

    useEffect(() => {
        if (user) {
            reset({
                fullname: user.fullname || '',
                email: user.email || '',
                username: user.username || '',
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
                description: 'Your settings have been updated successfully',
            });
            reset(data);
        }
    };

    return (
        <div>
            <Sidebar activePage="settings" />
            <TopBar title="Settings" />
            <main className="ml-0 md:ml-64 min-h-screen pt-24 px-6 md:px-8">
                {/* User Profile Header */}
                <div className="mb-12">
                    <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-8 flex items-center gap-6">
                        <Avatar className="h-24 w-24 bg-primary-fixed border-4 border-white">
                            <AvatarImage
                                src={currentUser?.photoURL || undefined}
                                alt={currentUser?.displayName || 'User'}
                            />
                            <AvatarFallback className="bg-primary-fixed text-white text-2xl">
                                {currentUser?.displayName?.charAt(0).toUpperCase() || 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="text-white">
                            <h1 className="text-headline-lg font-bold">{currentUser?.displayName || 'User'}</h1>
                            <p className="text-body-md opacity-90">{user?.email || currentUser?.email}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Personal Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Personal Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-label-md text-on-surface-variant mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                {...register('fullname')}
                                                className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                                placeholder="Enter full name"
                                            />
                                            {errors.fullname && (
                                                <span className="text-error text-label-md mt-1 block">
                                                    {errors.fullname.message}
                                                </span>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-label-md text-on-surface-variant mb-2">
                                                Username
                                            </label>
                                            <input
                                                type="text"
                                                {...register('username')}
                                                className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                                placeholder="Enter username"
                                            />
                                            {errors.username && (
                                                <span className="text-error text-label-md mt-1 block">
                                                    {errors.username.message}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-label-md text-on-surface-variant mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            {...register('email')}
                                            className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                            placeholder="Enter email"
                                        />
                                        {errors.email && (
                                            <span className="text-error text-label-md mt-1 block">
                                                {errors.email.message}
                                            </span>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-primary text-on-primary hover:bg-opacity-90"
                                    >
                                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
