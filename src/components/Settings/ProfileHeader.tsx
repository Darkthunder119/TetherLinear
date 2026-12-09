import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ProfileHeaderProps {
    displayName?: string | null;
    email?: string | null;
    photoURL?: string | null;
}

const getDisplayName = (displayName?: string | null): string => displayName || 'User';

const getInitial = (displayName?: string | null): string => displayName?.charAt(0).toUpperCase() || 'U';

const ProfileHeader = ({ displayName, email, photoURL }: ProfileHeaderProps): React.ReactElement => (
    <div className="mb-12">
        <div className="flex flex-col items-start gap-4 rounded-lg bg-gradient-to-r from-primary to-primary/80 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <Avatar className="h-24 w-24 bg-primary-fixed border-4 border-white">
                <AvatarImage src={photoURL || undefined} alt={getDisplayName(displayName)} />
                <AvatarFallback className="bg-primary-fixed text-white text-2xl">
                    {getInitial(displayName)}
                </AvatarFallback>
            </Avatar>
            <div className="text-white">
                <h1 className="text-headline-lg font-bold">{getDisplayName(displayName)}</h1>
                <p className="text-body-md opacity-90">{email}</p>
            </div>
        </div>
    </div>
);

export default ProfileHeader;
