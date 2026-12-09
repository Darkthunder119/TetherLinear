import { Droppable } from '@hello-pangea/dnd';

import type { LaneAccent, SwimLane as SwimLaneModel } from '@/lib/constants/board';
import { cn } from '@/lib/utils';

import KanbanCard from './KanbanCard';

const LANE_ACCENTS: Record<LaneAccent, string> = {
    slate: 'text-outline',
    blue: 'text-primary',
    amber: 'text-amber-500',
    green: 'text-success',
};

interface SwimLaneProps {
    lane: SwimLaneModel;
}

const SwimLane = ({ lane }: SwimLaneProps) => (
    <section className="flex min-h-full w-[320px] shrink-0 flex-col" aria-label={lane.title}>
        <header className="sticky top-0 z-10 flex items-center gap-2 bg-surface-container-low px-1 pt-1 pb-3">
            <span className={cn('material-symbols-outlined text-[20px]', LANE_ACCENTS[lane.accent])} aria-hidden="true">
                {lane.icon}
            </span>
            <h3 className="text-body-md font-semibold text-on-surface">{lane.title}</h3>
            <span className="rounded-full bg-surface-container-high px-2 py-0.5 text-[11px] font-semibold text-on-surface-variant">
                {lane.cards.length}
            </span>
        </header>

        <Droppable droppableId={lane.id}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                        'flex min-h-[120px] flex-col gap-3 rounded-xl p-1 transition-colors',
                        snapshot.isDraggingOver && 'bg-primary/5 ring-1 ring-primary/20 ring-inset',
                    )}
                >
                    {lane.cards.map((card, index) => (
                        <KanbanCard key={card.id} card={card} index={index} />
                    ))}
                    {provided.placeholder}

                    {lane.cards.length === 0 && !snapshot.isDraggingOver && (
                        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-outline-variant p-6 text-center text-body-sm text-outline">
                            Drop a card here
                        </div>
                    )}
                </div>
            )}
        </Droppable>
    </section>
);

export default SwimLane;
