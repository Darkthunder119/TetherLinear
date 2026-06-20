import { FC, useState, ReactNode } from 'react';

import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '@/lib/helpers/useAuth';

import Logo from '../Decoration/Logo';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

const NAV_LINKS = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/kanban', label: 'Kanban' },
    { href: '/add-task', label: 'Add Task' },
    { href: '/settings', label: 'Settings' },
] as const;

const Navbar: FC<{ children?: ReactNode }> = ({ children }) => {
     
    const { signOut, currentUser } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/kanban', label: 'Kanban' },
        { href: '/add-task', label: 'Add Task' },
        { href: '/settings', label: 'Settings' },
    ];

    const handleLogout = async () => {
        await signOut();
        navigate('/logout');
    };

    return (
        <div className="bg-surface min-h-screen flex flex-col">
            {/* Top Navigation Bar */}
            <nav className="border-b border-border bg-white sticky top-0 z-40">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex items-center justify-between h-16 px-4 lg:px-8">
                        {/* Logo */}
                        <Link to="/dashboard" className="flex-shrink-0">
                            <Logo className="text-2xl" />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-8">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    className="text-body-md text-on-surface hover:text-primary transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* User Menu & Actions */}
                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex items-center gap-2">
                                <Avatar className="h-8 w-8 bg-primary">
                                    <AvatarImage
                                        src={currentUser?.photoURL || undefined}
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
                            </div>

                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="text-on-surface hover:text-error"
                            >
                                Logout
                            </Button>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="lg:hidden p-2 hover:bg-surface-container rounded transition-colors"
                                aria-label="Toggle menu"
                            >
                                {mobileOpen ? (
                                    <X className="h-5 w-5 text-on-surface" />
                                ) : (
                                    <Menu className="h-5 w-5 text-on-surface" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation Menu */}
                    {mobileOpen && (
                        <div className="lg:hidden border-t border-border bg-surface-container px-4 py-3">
                            <div className="flex flex-col gap-3">
                                {NAV_LINKS.map((link) => (
                                    <Link
                                        key={link.href}
                                        to={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-body-md text-on-surface hover:text-primary transition-colors py-2"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    );
};

export default Navbar;
