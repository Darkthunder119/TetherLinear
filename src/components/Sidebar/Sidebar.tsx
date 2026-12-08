import { Link, useLocation } from 'react-router-dom';

const navItems = [
    { id: 'board', label: 'Board', icon: 'view_kanban', path: '/board' },
    { id: 'settings', label: 'Settings', icon: 'settings', path: '/settings' },
];

const Sidebar = () => {
    const location = useLocation();

    return (
        <nav className="fixed top-0 left-0 z-50 hidden h-screen w-64 flex-col border-r border-outline-variant bg-surface px-4 py-8 md:flex">
            {/* Logo Section */}
            <div className="mb-8 px-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
                        <span className="material-symbols-outlined text-on-primary">token</span>
                    </div>
                    <div>
                        <h2 className="text-headline-md font-bold text-primary">Tether</h2>
                        <p className="text-[10px] font-bold tracking-wider text-outline uppercase">Ticket Management</p>
                    </div>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 space-y-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.id}
                            to={item.path}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-body-md transition-colors ${
                                isActive
                                    ? 'border-r-2 border-primary bg-secondary-container/50 text-primary'
                                    : 'text-secondary hover:bg-surface-container-high'
                            }`}
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default Sidebar;
