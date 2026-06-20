import { FC, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useMutation } from 'urql';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
        <div className="flex-1 overflow-auto">
            <div className="p-8 max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-headline-lg text-on-surface mb-2">Settings</h1>
                    <p className="text-body-md text-on-surface-variant">Update your profile information</p>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullname">Full Name</Label>
                                <Input id="fullname" {...register('fullname')} placeholder="Enter your full name" />
                                {errors.fullname && (
                                    <span className="text-error text-body-sm">{errors.fullname.message}</span>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    {...register('email')}
                                    placeholder="Enter your email address"
                                />
                                {errors.email && (
                                    <span className="text-error text-body-sm">{errors.email.message}</span>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input id="username" {...register('username')} placeholder="Enter your username" />
                                {errors.username && (
                                    <span className="text-error text-body-sm">{errors.username.message}</span>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4 border-t border-border">
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                                </Button>
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Settings;
