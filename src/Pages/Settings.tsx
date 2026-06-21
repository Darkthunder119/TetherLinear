import { FC, useEffect, useState } from 'react';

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
    const { currentUser, signOut } = useAuth();
    const { user, setUser } = useUser();
    const { toast } = useToast();
    const [, updateUser] = useMutation(UpdateUserDocument);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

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

    const handleDeleteAccount = async () => {
        if (!currentUser?.uid) {
            return;
        }

        // Delete account logic would go here
        toast({
            toastType: 'info',
            title: 'Delete Account',
            description: 'Account deletion is not yet implemented',
        });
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
                            <p className="text-body-md opacity-90">Senior Product Designer • Design Ops</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Personal Information */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                <CardTitle>Personal Information</CardTitle>
                                <Button variant="ghost" size="sm" className="text-primary">
                                    Save Changes
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-label-md text-on-surface-variant mb-2">
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                {...register('fullname')}
                                                className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                                placeholder="Enter first name"
                                            />
                                            {errors.fullname && (
                                                <span className="text-error text-label-md mt-1 block">
                                                    {errors.fullname.message}
                                                </span>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-label-md text-on-surface-variant mb-2">
                                                Job Title
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                                placeholder="Senior Product Designer"
                                            />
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

                        {/* Subscription & Billing */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Subscription & Billing</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {/* Trial Status */}
                                    <div className="bg-primary-fixed/10 border border-primary/20 rounded-lg p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="text-body-md font-semibold text-on-surface">
                                                    Active Trial - 7-Day Free Trial
                                                </p>
                                                <p className="text-label-md text-on-surface-variant mt-1">
                                                    6 days remaining
                                                </p>
                                            </div>
                                            <span className="text-headline-md font-bold text-primary">$0.00</span>
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div>
                                        <p className="text-label-md text-on-surface-variant font-semibold mb-3">
                                            Included Features
                                        </p>
                                        <ul className="space-y-2">
                                            <li className="flex items-center gap-2 text-body-sm text-on-surface">
                                                <span
                                                    className="material-symbols-outlined text-primary"
                                                    style={{ fontSize: '18px' }}
                                                >
                                                    check_circle
                                                </span>
                                                Unlimited active tickets
                                            </li>
                                            <li className="flex items-center gap-2 text-body-sm text-on-surface">
                                                <span
                                                    className="material-symbols-outlined text-primary"
                                                    style={{ fontSize: '18px' }}
                                                >
                                                    check_circle
                                                </span>
                                                Advanced velocity analytics
                                            </li>
                                            <li className="flex items-center gap-2 text-body-sm text-on-surface">
                                                <span
                                                    className="material-symbols-outlined text-primary"
                                                    style={{ fontSize: '18px' }}
                                                >
                                                    check_circle
                                                </span>
                                                Priority email support
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Upgrade Button */}
                                    <Button className="w-full bg-primary text-on-primary hover:bg-opacity-90">
                                        Upgrade with Stripe
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Work Summary */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Work Summary</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center">
                                        <div className="text-headline-md font-bold text-primary">14</div>
                                        <p className="text-label-md text-on-surface-variant">Active Tickets</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-headline-md font-bold text-primary">28.5</div>
                                        <p className="text-label-md text-on-surface-variant">Avg. Hours/Week</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-headline-md font-bold text-primary">142</div>
                                        <p className="text-label-md text-on-surface-variant">Total Points</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-headline-md font-bold text-primary">98%</div>
                                        <p className="text-label-md text-on-surface-variant">On Time Rate</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Your Goal Progress */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Your Goal Progress</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-body-md text-on-surface">Q4 Sprint Goals</span>
                                            <span className="text-label-md font-semibold text-primary">75%</span>
                                        </div>
                                        <div className="w-full bg-surface-container rounded-full h-2">
                                            <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-body-md text-on-surface">Annual Targets</span>
                                            <span className="text-label-md font-semibold text-primary">45%</span>
                                        </div>
                                        <div className="w-full bg-surface-container rounded-full h-2">
                                            <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Notifications */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Notifications</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-body-md font-medium text-on-surface">Email Digests</p>
                                        <p className="text-label-md text-on-surface-variant">Weekly summary emails</p>
                                    </div>
                                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-secondary transition-colors hover:bg-secondary/80 cursor-pointer">
                                        <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"></span>
                                    </button>
                                </div>

                                <div className="border-t border-outline-variant pt-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-body-md font-medium text-on-surface">Ticket Updates</p>
                                            <p className="text-label-md text-on-surface-variant">
                                                Changes to assigned tickets
                                            </p>
                                        </div>
                                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-secondary transition-colors hover:bg-secondary/80 cursor-pointer">
                                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"></span>
                                        </button>
                                    </div>
                                </div>

                                <div className="border-t border-outline-variant pt-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-body-md font-medium text-on-surface">Team Updates</p>
                                            <p className="text-label-md text-on-surface-variant">Changes in the team</p>
                                        </div>
                                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-outline-variant transition-colors hover:bg-outline-variant/80 cursor-pointer">
                                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"></span>
                                        </button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Danger Zone */}
                        <Card className="border-error/30 bg-error/5">
                            <CardHeader>
                                <CardTitle className="text-error">Danger Zone</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-body-sm text-on-surface-variant mb-4">
                                    Permanently delete your account and all of your data.
                                </p>
                                {!showDeleteConfirm ? (
                                    <Button
                                        variant="outline"
                                        className="w-full border-error text-error hover:bg-error/10 cursor-pointer"
                                        onClick={() => setShowDeleteConfirm(true)}
                                    >
                                        Delete Account
                                    </Button>
                                ) : (
                                    <div className="space-y-3">
                                        <p className="text-body-sm font-semibold text-error">
                                            Are you sure? This action cannot be undone.
                                        </p>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                className="flex-1 cursor-pointer"
                                                onClick={() => setShowDeleteConfirm(false)}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                className="flex-1 bg-error text-white hover:bg-error/90 cursor-pointer"
                                                onClick={handleDeleteAccount}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
