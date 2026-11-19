import { Link, useLocation } from 'react-router-dom';

type ActivePage = 'settings';

interface SidebarProps {
    activePage?: ActivePage;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage }) => {
    const location = useLocation();

    const navItems = [{ id: 'settings', label: 'Settings', icon: 'settings', path: '/settings' }];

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
        </nav>
    );
};

export default Sidebar;
