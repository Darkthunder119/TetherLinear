import { FC } from 'react';

import { useNavigate } from 'react-router-dom';
import { useMutation, useClient } from 'urql';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import auth from '@/lib/firebase';
import { CreateUserDocument } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { handleCreateUser } from '@/lib/helpers/userCreationOnLogin';
import { useUser } from '@/lib/helpers/useUser';

import GitHubIcon from '../Decoration/GitHubIcon';
import { Button } from '../ui/button';

interface GithubLoginProps {
    simple?: boolean;
}

const GithubLogin: FC<GithubLoginProps> = ({ simple = false }) => {
    const { signIn, signOut } = useAuth();
    const { setUser } = useUser();
    const navigate = useNavigate();
    const { toast } = useToast();
    const client = useClient();
    const [, createUser] = useMutation(CreateUserDocument);
    const onCreateUser = handleCreateUser({ toast, navigate, setUser, signOut });

    const handleClick = async () => {
        const user = await signIn(auth, 'GITHUB');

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
                <GitHubIcon className="w-5 h-5" />
                Continue with GitHub
            </button>
        );
    }

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>GitHub</CardTitle>
                    <CardDescription>Use your GitHub Account to Login</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="cursor-pointer" onClick={handleClick}>
                        <div className="flex items-center gap-2 cursor-pointer">
                            <GitHubIcon />
                            <span>Sign in with GitHub</span>
                        </div>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default GithubLogin;
