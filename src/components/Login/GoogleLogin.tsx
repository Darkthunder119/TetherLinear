import { FC } from 'react';

import { useNavigate } from 'react-router-dom';
import { useMutation } from 'urql';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import auth from '@/lib/firebase';
import { CreateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';

import GoogleIcon from '../Decoration/GoogleIcon';

const GoogleLogin: FC = () => {
    const { signIn } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [, createUser] = useMutation(CreateUserDocument);

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Google</CardTitle>
                    <CardDescription>Use your Google Account to Login</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        variant="outline"
                        className="bg-gray-50"
                        onClick={async () => {
                            const user = await signIn(auth, 'GOOGLE');

                            if (user?.uid && user?.email) {
                                const result = await createUser({
                                    input: {
                                        firebaseUser: user.uid,
                                        email: user.email,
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
                                        description: `User created successfully, welcome ${user.displayName || 'User'}!`,
                                    });
                                }

                                navigate('/dashboard');
                            } else {
                                toast({
                                    toastType: 'error',
                                    title: 'Authentication Failed',
                                    description: 'User authentication failed.',
                                });
                                navigate('/login');
                            }
                        }}
                    >
                        <div className="flex items-center gap-2 cursor-pointer">
                            <GoogleIcon />
                            <span>Sign in with Google</span>
                        </div>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default GoogleLogin;
