import { FC, useState, ReactNode } from 'react';

import { Link } from 'react-router-dom';

import { useAuth } from '@/lib/helpers/useAuth';

import Logo from '../Decoration/Logo';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

const Navbar: FC<{ children?: ReactNode }> = ({ children }) => {
    const { signOut, currentUser } = useAuth();

    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="bg-shadesOffWhite h-screen flex flex-col overflow-hidden">
            {/* Mobile header */}
            <header className="lg:hidden w-full flex items-center justify-between px-4 py-3 border-b border-shadesMetal">
                <div className="flex items-center gap-3">
                    <Logo className="text-3xl" />
                </div>

                <button
                    aria-label="Open menu"
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen((s) => !s)}
                    className="p-2 rounded-md hover:bg-gray-100"
                >
                    {/* simple hamburger */}
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {mobileOpen ? (
                            <path
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </header>

            <div className="flex w-full h-screen flex-1">
                {/* Desktop sidebar (never scrolls) */}
                <aside className="hidden lg:flex text-tetherBlue text-xl w-64 flex-col border-r-4 border-shadesMetal px-4 justify-between h-full overflow-hidden">
                    <div className="py-4 flex flex-col gap-4 items-center">
                        <Logo className="text-5xl" />
                        <div className="flex gap-4 items-center">
                            <Avatar className="cursor-pointer">
                                <AvatarImage src={currentUser?.photoURL || undefined} />
                                <AvatarFallback>{currentUser?.displayName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div>{currentUser?.displayName}</div>
                                <div className="text-sm text-shadesMetal">{currentUser?.email}</div>
                            </div>
                        </div>
                        <nav className="flex flex-col gap-4 text-sm">
                            <Link to="/dashboard" className="hover:text-tetherBlue/80">
                                Dashboard
                            </Link>
                            <Link to="/current-sprint" className="hover:text-tetherBlue/80">
                                Current Sprint
                            </Link>
                            <Link to="/issues" className="hover:text-tetherBlue/80">
                                My Issues
                            </Link>
                            <Link to="/settings" className="hover:text-tetherBlue/80">
                                Settings
                            </Link>
                        </nav>
                    </div>
                    <Button className="text-center mb-4 bg-tetherBlue hover:bg-tetherDarkBlue">
                        <Link
                            to="/logout"
                            onClick={async () => {
                                await signOut();
                            }}
                            className="cursor-pointer"
                        >
                            Log Out
                        </Link>
                    </Button>
                </aside>

                {/* Main content (children supplied by layout) */}
                <main className="flex-1 overflow-auto min-h-0">{children}</main>
            </div>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div className="lg:hidden fixed inset-0 z-50 text-tetherBlue">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
                    <div className="absolute left-0 top-0 bottom-0 w-3/4 bg-white shadow-lg p-4 overflow-auto">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <Logo className="text-3xl" />
                            </div>
                            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={currentUser?.photoURL || undefined} />
                                    <AvatarFallback>{currentUser?.displayName?.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-medium">{currentUser?.displayName}</div>
                                    <div className="text-sm text-shadesMetal">{currentUser?.email}</div>
                                </div>
                            </div>

                            <nav className="flex flex-col gap-3 mt-4">
                                <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                                    Dashboard
                                </Link>
                                <Link to="/current-sprint" onClick={() => setMobileOpen(false)}>
                                    Current Sprint
                                </Link>
                                <Link to="/issues" onClick={() => setMobileOpen(false)}>
                                    My Issues
                                </Link>
                                <Link to="/settings" onClick={() => setMobileOpen(false)}>
                                    Settings
                                </Link>
                            </nav>

                            <div className="mt-6">
                                <Button className="w-full bg-tetherBlue hover:bg-tetherDarkBlue">
                                    <Link
                                        to="/logout"
                                        onClick={async () => {
                                            setMobileOpen(false);
                                            await signOut();
                                        }}
                                        className="w-full text-center"
                                    >
                                        Log Out
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
