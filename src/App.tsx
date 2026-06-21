import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'urql';

import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/lib/context/AuthContext';
import { UserProvider } from '@/lib/context/UserContext';
import { client } from '@/lib/urqlClient';
import AddNewTask from '@/Pages/AddNewTask';
import Error from '@/Pages/Error';
import HomePage from '@/Pages/HomePage';
import KanbanBoard from '@/Pages/KanbanBoard';
import LoggedOut from '@/Pages/LoggedOut';
import Onboarding from '@/Pages/Onboarding';
import Settings from '@/Pages/Settings';
import SprintDashboard from '@/Pages/SprintDashboard';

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
                element: <SprintDashboard />,
            },
            {
                path: 'kanban',
                element: <KanbanBoard />,
            },
            {
                path: 'add-task',
                element: <AddNewTask />,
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
    {
        path: '/onboarding',
        element: <Onboarding />,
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
