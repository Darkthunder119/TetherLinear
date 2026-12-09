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
        <div className="pt-2 space-y-3">
            <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-outline-variant" />
                <span className="mx-3 text-xs uppercase tracking-wider text-on-surface-variant">Local Dev Only</span>
                <div className="flex-grow border-t border-outline-variant" />
            </div>

            <button
                type="button"
                onClick={handleDevLogin}
                className="w-full border border-dashed border-primary/50 bg-primary-fixed/30 text-on-surface font-label-md py-3 rounded-lg hover:bg-primary-fixed/50 transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
                <Terminal className="w-4 h-4 text-primary" />
                Continue as Dev User
            </button>

            <div className="text-center">
                <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-on-surface-variant hover:text-primary underline cursor-pointer"
                >
                    Reset dummy user data
                </button>
            </div>
        </div>
    );
};

export default DevLogin;
