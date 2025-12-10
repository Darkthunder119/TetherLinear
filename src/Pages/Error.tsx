import { Link, useRouteError, ErrorResponse } from 'react-router-dom';

import { useAuth } from '@/lib/helpers/useAuth';

const Error = () => {
    const error = useRouteError() as ErrorResponse;
    const { currentUser } = useAuth();

    return (
        <div className="bg-shadesBlack w-screen h-screen text-offWhite text-xl flex justify-center items-center flex-col">
            <div className="flex justify-center items-center gap-2 text-tetherBlue">
                <div>{error.statusText || 'Oops! An unexpected error occurred'}</div>
            </div>
            <Link to={currentUser ? '/dashboard' : '/'} className="underline">
                Return to Home Page
            </Link>
        </div>
    );
};

export default Error;
