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
            <div
                className="mt-[18px] mb-2.5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--lp-ink-faint,#5b6d7a)]"
                aria-hidden="true"
            >
                <span className="h-px flex-1 bg-[var(--lp-line,rgba(15,30,43,0.16))]" />
                <span>Local dev</span>
                <span className="h-px flex-1 bg-[var(--lp-line,rgba(15,30,43,0.16))]" />
            </div>

            <button
                type="button"
                onClick={handleDevLogin}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-[7px] border-[1.5px] border-dashed border-[rgba(31,78,216,0.55)] bg-[rgba(31,78,216,0.06)] px-4 text-[14px] font-semibold leading-none text-[var(--lp-cobalt-deep,#163ca9)] transition-colors duration-[140ms] hover:bg-[rgba(31,78,216,0.11)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--lp-cobalt,#1f4ed8)]"
            >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                Continue as Dev User
            </button>

            <div className="mt-2.5 text-center">
                <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-sm text-xs text-[var(--lp-ink-faint,#5b6d7a)] underline underline-offset-[3px] transition-colors duration-[140ms] hover:text-[var(--lp-cobalt,#1f4ed8)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--lp-cobalt,#1f4ed8)]"
                >
                    Reset dummy user data
                </button>
            </div>
        </div>
    );
};

export default DevLogin;
