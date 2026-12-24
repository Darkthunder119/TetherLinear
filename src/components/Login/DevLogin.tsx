import { FC } from 'react';

import { Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useClient } from 'urql';

import { useToast } from '@/hooks/use-toast';
import type { User } from '@/lib/constants/types';
import { resetDevUser } from '@/lib/dev/devAuthStore';
import { GetUserDocument, type GetUserQuery } from '@/lib/graphql/generated/graphql';
import { useAuth } from '@/lib/helpers/useAuth';
import { useUser } from '@/lib/helpers/useUser';

const toAppUser = (userData: NonNullable<GetUserQuery['user']>): User => ({
    id: userData.id,
    username: userData.username,
    email: userData.email,
    fullname: userData.fullname ?? '',
    firebaseUser: userData.firebaseUser ?? '',
    createdAt: userData.createdAt,
    updatedAt: userData.updatedAt,
});

const DevLogin: FC = () => {
    const { signInDev, signOut } = useAuth();
    const { setUser } = useUser();
    const navigate = useNavigate();
    const { toast } = useToast();
    const client = useClient();

    const failDevLogin = async (title: string, description: string) => {
        toast({
            toastType: 'error',
            title,
            description,
        });
        await signOut();
        navigate('/');
    };

    const handleDevLogin = async () => {
        const devUser = await signInDev();

        if (!devUser?.uid) {
            await failDevLogin('Dev Authentication Failed', 'Could not initialize local dev user.');

            return;
        }

        const result = await client
            .query(
                GetUserDocument,
                {
                    firebaseUser: devUser.uid,
                },
                { requestPolicy: 'network-only' },
            )
            .toPromise();

        const userData = result.data?.user;

        if (result.error?.message || !userData) {
            await failDevLogin('Error', result.error?.message || 'Failed to load dummy user.');

            return;
        }

        const mappedUser = toAppUser(userData);

        setUser(mappedUser);
        toast({
            toastType: 'success',
            title: 'Dev Login Active',
            description: `Signed in as ${mappedUser.fullname || 'Dev User'} (local dev).`,
        });
        navigate('/settings');
    };

    const handleReset = () => {
        const defaultUser = resetDevUser();

        toast({
            toastType: 'success',
            title: 'Dummy Data Reset',
            description: `Reset local dev user back to ${defaultUser.email}.`,
        });
    };

    return (
        <div>
            <div className="auth-divider" aria-hidden="true">
                <span>Local dev</span>
            </div>

            <button type="button" onClick={handleDevLogin} className="landing-dev-btn">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                Continue as Dev User
            </button>

            <div className="mt-2.5 text-center">
                <button type="button" onClick={handleReset} className="landing-reset-btn">
                    Reset dummy user data
                </button>
            </div>
        </div>
    );
};

export default DevLogin;
