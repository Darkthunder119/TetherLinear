import { Link, useLocation } from 'react-router-dom';

type ActivePage = 'dashboard' | 'kanban' | 'new-ticket' | 'settings' | 'reports' | 'team-members';

interface SidebarProps {
    activePage?: ActivePage;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage }) => {
    const location = useLocation();

    const navItems = [
        { id: 'dashboard', label: 'Sprint Dashboard', icon: 'dashboard', path: '/dashboard' },
        { id: 'kanban', label: 'Kanban Board', icon: 'view_kanban', path: '/kanban' },
        { id: 'reports', label: 'Reports', icon: 'analytics', path: '#' },
        { id: 'team-members', label: 'Team Members', icon: 'group', path: '#' },
    ];

    const isActive = (id: string) =>
        activePage === id || location.pathname === navItems.find((item) => item.id === id)?.path;

    return (
        <nav className="fixed left-0 top-0 z-50 flex flex-col h-screen py-8 px-4 bg-surface border-r border-outline-variant w-64 hidden md:flex">
            {/* Logo Section */}
            <div className="px-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                        <span className="material-symbols-outlined text-on-primary">token</span>
                    </div>
                    <div>
                        <h2 className="text-headline-md font-bold text-primary">Tether</h2>
                        <p className="text-[10px] text-outline uppercase tracking-wider font-bold">Ticket Management</p>
                    </div>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.id}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-body-md transition-colors ${
                            isActive(item.id)
                                ? 'text-primary bg-secondary-container/50 border-r-2 border-primary'
                                : 'text-secondary hover:bg-surface-container-high'
                        }`}
                    >
                        <span className="material-symbols-outlined">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </div>

            {/* New Ticket Button */}
            <Link
                to="/add-task"
                className="mt-4 mb-8 mx-2 bg-primary text-on-primary font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all w-full"
            >
                <span className="material-symbols-outlined text-sm">add</span>
                New Ticket
            </Link>

            {/* Settings */}
            <div className="pt-4 border-t border-outline-variant space-y-1">
                <Link
                    to="/settings"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-body-md transition-colors ${
                        isActive('settings')
                            ? 'text-primary bg-secondary-container/50 border-r-2 border-primary'
                            : 'text-secondary hover:bg-surface-container-high'
                    }`}
                >
                    <span className="material-symbols-outlined">settings</span>
                    <span>Settings</span>
                </Link>
            </div>
        </nav>
    );
};

export default Sidebar;
