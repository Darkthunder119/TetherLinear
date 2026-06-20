import { useNavigate } from 'react-router-dom';

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/helpers/useAuth';

interface TopBarProps {
    title: string;
    userAvatar?: string;
}

const TopBar: React.FC<TopBarProps> = ({ title, userAvatar }) => {
    const { signOut, currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/logout');
    };

    return (
        <header className="fixed top-0 right-0 z-40 bg-surface border-b border-outline-variant flex justify-between items-center h-16 px-8 ml-64 left-0">
            <div className="flex items-center gap-6">
                <h1 className="font-headline-md text-headline-md font-bold text-primary">{title}</h1>
                <div className="hidden md:flex items-center bg-surface-container rounded-lg px-3 py-1.5 border border-outline-variant">
                    <span className="material-symbols-outlined text-outline text-sm">search</span>
                    <input
                        className="bg-transparent border-none focus:ring-0 text-body-sm w-64"
                        placeholder="Search tickets, people, or tags..."
                        type="text"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-on-surface-variant hover:text-primary transition-all cursor-pointer">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:text-primary transition-all cursor-pointer">
                    <span className="material-symbols-outlined">help</span>
                </button>
                <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-outline-variant">
                    <Avatar className="h-8 w-8 bg-primary">
                        <AvatarImage
                            src={currentUser?.photoURL || userAvatar || undefined}
                            alt={currentUser?.displayName || 'User'}
                        />
                        <AvatarFallback className="bg-primary text-white text-xs">
                            {currentUser?.displayName?.charAt(0).toUpperCase() || 'U'}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="text-label-md font-semibold text-on-surface">
                            {currentUser?.displayName || 'User'}
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleLogout}
                        className="text-on-surface hover:text-error ml-4 cursor-pointer"
                    >
                        Logout
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default TopBar;
