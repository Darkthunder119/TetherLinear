import SidebarNav from './SidebarNav';

const Sidebar = (): React.ReactElement => (
    <nav className="fixed top-0 left-0 z-50 hidden h-screen w-64 flex-col border-r border-outline-variant bg-surface px-4 py-8 md:flex">
        <SidebarNav />
    </nav>
);

export default Sidebar;
