import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { Provider } from 'urql';

import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/lib/context/AuthContext';
import { UserProvider } from '@/lib/context/UserContext';
import { client } from '@/lib/urqlClient';
import BoardPage from '@/Pages/BoardPage';
import Error from '@/Pages/Error';
import HomePage from '@/Pages/HomePage';
import LoggedOut from '@/Pages/LoggedOut';
import Settings from '@/Pages/Settings';

// Router configuration
const router = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: <Navigate to="/board" replace />,
            },
            {
                path: 'board',
                element: <BoardPage />,
                handle: { title: 'Board' },
            },
            {
                path: 'settings',
                element: <Settings />,
                handle: { title: 'Settings' },
            },
        ],
    },
    {
        path: '/logout',
        element: <LoggedOut />,
        errorElement: <Error />,
    },
]);

const App = () => (
    <AuthProvider>
        <Provider value={client}>
            <UserProvider>
                <RouterProvider router={router} />
                <Toaster />
            </UserProvider>
        </Provider>
    </AuthProvider>
);

export default App;
