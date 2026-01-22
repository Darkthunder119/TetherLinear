import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'urql';

import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/lib/context/AuthContext';
import { UserProvider } from '@/lib/context/UserContext';
import { client } from '@/lib/urqlClient';
import Dashboard from '@/Pages/Dashboard';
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
                path: 'dashboard',
                element: <Dashboard />,
            },
            {
                path: 'settings',
                element: <Settings />,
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
