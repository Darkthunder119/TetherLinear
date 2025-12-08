import { FC } from 'react';

import { Link, Outlet } from 'react-router-dom';

import { useAuth } from '@/lib/helpers/useAuth';

import Logo from '../Decoration/Logo';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

const Navbar: FC = () => {
    const { signOut, currentUser } = useAuth();

    return (
        <div className="bg-shadesOffWhite w-screen h-screen">
            <div className="flex w-full h-full gap-2">
                <div className="text-tetherBlue text-xl w-1/8 flex flex-col border-r-4 border-shadesMetal px-4 justify-between">
                    <div className="py-4 flex flex-col gap-4 items-center">
                        <Logo className="text-5xl" />
                        <div className="flex gap-4 items-center">
                            <Avatar className="cursor-pointer">
                                <AvatarImage src={currentUser?.photoURL || undefined} />
                                <AvatarFallback>{currentUser?.displayName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>{currentUser?.displayName}</div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/current-sprint">Current Sprint</Link>
                            <Link to="/issues">My Issues</Link>
                            <Link to="/settings">Settings</Link>
                        </div>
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
                </div>
                <Outlet />
            </div>
        </div>
    );
};

export default Navbar;
