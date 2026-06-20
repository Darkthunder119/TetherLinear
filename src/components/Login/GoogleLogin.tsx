import { FC } from 'react';

import { useNavigate } from 'react-router-dom';
import { useMutation, useClient } from 'urql';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import auth from '@/lib/firebase';
import { CreateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { handleCreateUser } from '@/lib/helpers/userCreationOnLogin';
import { useUser } from '@/lib/helpers/useUser';

import GoogleIcon from '../Decoration/GoogleIcon';

interface GoogleLoginProps {
    simple?: boolean;
}

const GoogleLogin: FC<GoogleLoginProps> = ({ simple = false }) => {
    const { signIn, signOut } = useAuth();
    const { setUser } = useUser();
    const navigate = useNavigate();
    const { toast } = useToast();
    const client = useClient();
    const onCreateUser = handleCreateUser({ toast, navigate, setUser, signOut });
    const [, createUser] = useMutation(CreateUserDocument);

    const handleClick = async () => {
        const user = await signIn(auth, 'GOOGLE');

        if (user?.uid && user?.email) {
            await onCreateUser(client, createUser, user.uid, user.email, user.displayName);
        } else {
            toast({
                toastType: 'error',
                title: 'Authentication Failed',
                description: 'User authentication failed.',
            });
            await signOut();
            navigate('/');
        }
    };

    if (simple) {
        return (
            <button
                type="button"
                onClick={handleClick}
                className="w-full border border-outline-variant text-on-surface font-label-md py-3 rounded-lg hover:bg-surface-container-low transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
                <GoogleIcon className="w-5 h-5" />
                Continue with Google
            </button>
        );
    }

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Google</CardTitle>
                    <CardDescription>Use your Google Account to Login</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="bg-gray-50 cursor-pointer" onClick={handleClick}>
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
