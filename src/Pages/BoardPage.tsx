import { FC } from 'react';

import Board from '@/components/Board/Board';
import { useBoard } from '@/lib/helpers/useBoard';

const BoardPage: FC = () => {
    const { lanes, moveCard, collapseLane } = useBoard();
    const ticketCount = lanes.reduce((total, lane) => total + lane.cards.length, 0);

    return (
        <div className="flex h-[calc(100vh-8rem)] flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <h2 className="text-headline-lg font-bold text-on-surface">Sprint 24</h2>
                <span className="rounded-full border border-outline-variant bg-surface-container-lowest px-2.5 py-0.5 text-label-md text-on-surface-variant">
                    {ticketCount} tickets
                </span>
            </div>

            <div className="min-h-0 flex-1 rounded-xl bg-surface-container-low p-4">
                <Board lanes={lanes} onMoveCard={moveCard} collapseLane={collapseLane} />
            </div>
        </div>
    );
};

export default BoardPage;
