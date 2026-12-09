import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';

import SidebarNav from './SidebarNav';

interface MobileSidebarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const MobileSidebar = ({ open, onOpenChange }: MobileSidebarProps): React.ReactElement => (
    <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
            id="mobile-sidebar"
            side="left"
            className="flex w-72 max-w-[85vw] flex-col border-outline-variant bg-surface px-4 py-8 md:hidden"
        >
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SheetDescription className="sr-only">Primary navigation links.</SheetDescription>
            <SidebarNav onNavigate={() => onOpenChange(false)} />
        </SheetContent>
    </Sheet>
);

export default MobileSidebar;
