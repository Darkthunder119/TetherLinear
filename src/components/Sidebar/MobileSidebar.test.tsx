import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import MobileSidebar from '@/components/Sidebar/MobileSidebar';

const renderDrawer = (open = true) => {
    const onOpenChange = vi.fn();

    render(
        <MemoryRouter>
            <MobileSidebar open={open} onOpenChange={onOpenChange} />
        </MemoryRouter>,
    );

    return { onOpenChange };
};

afterEach(cleanup);

describe('MobileSidebar', () => {
    it('renders the navigation links when open', () => {
        renderDrawer();

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /board/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /settings/i })).toBeInTheDocument();
    });

    it('does not render when closed', () => {
        renderDrawer(false);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('requests close on escape', async () => {
        const { onOpenChange } = renderDrawer();

        await userEvent.keyboard('{Escape}');

        expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('requests close when a navigation item is selected', async () => {
        const { onOpenChange } = renderDrawer();

        await userEvent.click(screen.getByRole('link', { name: /settings/i }));

        expect(onOpenChange).toHaveBeenCalledWith(false);
    });
});
