import { Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/helpers/useAuth';

interface TopBarProps {
    title: string;
    userAvatar?: string;
    menuOpen?: boolean;
    onMenuClick: () => void;
}

interface TopBarUserActionsProps {
    userAvatar?: string;
}

const getAvatarSrc = (photoURL?: string | null, userAvatar?: string): string | undefined =>
    photoURL || userAvatar || undefined;

const getDisplayName = (displayName?: string | null): string => displayName || 'User';

const getInitial = (displayName?: string | null): string => displayName?.charAt(0).toUpperCase() || 'U';

const TopBarUserActions = ({ userAvatar }: TopBarUserActionsProps): React.ReactElement => {
    const { signOut, currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async (): Promise<void> => {
        await signOut();
        navigate('/logout');
    };

    return (
        <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-2 md:gap-3 md:pl-4">
                <Avatar className="h-8 w-8 bg-primary">
                    <AvatarImage
                        src={getAvatarSrc(currentUser?.photoURL, userAvatar)}
                        alt={getDisplayName(currentUser?.displayName)}
                    />
                    <AvatarFallback className="bg-primary text-white text-xs">
                        {getInitial(currentUser?.displayName)}
                    </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                    <p className="text-label-md font-semibold text-on-surface">
                        {getDisplayName(currentUser?.displayName)}
                    </p>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-on-surface hover:text-error ml-1 cursor-pointer md:ml-4"
                >
                    Logout
                </Button>
            </div>
        </div>
    );
};

const TopBar: React.FC<TopBarProps> = ({ title, userAvatar, menuOpen, onMenuClick }): React.ReactElement => (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-outline-variant bg-surface px-4 md:left-64 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
            <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={onMenuClick}
                aria-label="Open navigation"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mobile-sidebar"
            >
                <Menu className="h-5 w-5" />
            </Button>
            <h1 className="truncate font-headline-md text-headline-md font-bold text-primary">{title}</h1>
        </div>
        <TopBarUserActions userAvatar={userAvatar} />
    </header>
);

export default TopBar;
