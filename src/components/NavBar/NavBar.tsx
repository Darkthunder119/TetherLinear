import { FC, ReactNode } from 'react';

import { Settings, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '@/lib/helpers/useAuth';

import Logo from '../Decoration/Logo';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

const NAV_LINKS = [
    { href: '/dashboard', label: 'Sprint Dashboard', icon: '📊' },
    { href: '/kanban', label: 'Kanban Board', icon: '📋' },
    { href: '/reports', label: 'Reports', icon: '📈' },
    { href: '/team', label: 'Team Members', icon: '👥' },
    { href: '/add-task', label: 'Add Task', icon: '➕' },
] as const;

const Navbar: FC<{ children?: ReactNode }> = ({ children }) => {
    const { signOut, currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/logout');
    };

    return (
        <div className="flex h-screen bg-surface overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-border flex flex-col flex-shrink-0">
                {/* Logo */}
                <div className="p-6 border-b border-border">
                    <Link to="/dashboard" className="block">
                        <Logo className="text-2xl" />
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3">
                    <div className="space-y-1">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="flex items-center gap-3 px-4 py-3 rounded text-body-md font-medium text-on-surface hover:bg-surface-container transition-colors"
                            >
                                <span className="text-lg">{link.icon}</span>
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </nav>

                {/* User & Settings */}
                <div className="border-t border-border p-4 space-y-4">
                    {/* User Info */}
                    <div className="flex items-center gap-3 px-2">
                        <Avatar className="h-10 w-10 bg-primary flex-shrink-0">
                            <AvatarImage src={currentUser?.photoURL || undefined} />
                            <AvatarFallback className="bg-primary text-white text-sm font-semibold">
                                {currentUser?.displayName?.charAt(0).toUpperCase() || 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-label-md font-semibold text-on-surface truncate">
                                {currentUser?.displayName || 'User'}
                            </p>
                        </div>
                    </div>

                    {/* Settings & Logout */}
                    <div className="space-y-2">
                        <Link
                            to="/settings"
                            className="flex items-center gap-3 px-4 py-2 rounded text-body-md text-on-surface hover:bg-surface-container transition-colors"
                        >
                            <Settings className="h-4 w-4" />
                            <span>Settings</span>
                        </Link>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-on-surface hover:text-error"
                            onClick={handleLogout}
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="ml-2">Logout</span>
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto bg-surface">{children}</main>
        </div>
    );
};

export default Navbar;
