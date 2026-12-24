import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';

import KanbanCard from '@/components/Board/KanbanCard';
import { useBoard } from '@/lib/helpers/useBoard';
import { cn } from '@/lib/utils';

const LandingBoard = () => {
    const { lanes, moveCard } = useBoard();

    const handleDragEnd = (result: DropResult) => {
        const { destination, draggableId, source } = result;

        if (!destination) {
            return;
        }

        if (destination.droppableId === source.droppableId && destination.index === source.index) {
            return;
        }

        moveCard(draggableId, destination.droppableId, destination.index);
    };

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex gap-3 overflow-x-auto pb-2 md:gap-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
                {lanes.map((lane) => (
                    <section
                        key={lane.id}
                        aria-label={lane.title}
                        className="flex min-w-[272px] max-w-[320px] flex-1 flex-col rounded-xl border border-[var(--lp-line)] bg-[var(--lp-panel)] p-3 lg:min-w-0 lg:max-w-none"
                    >
                        <header className="flex items-center justify-between gap-2 px-1 pb-3">
                            <div className="flex items-center gap-2">
                                <span className={`landing-dot landing-dot-${lane.accent}`} aria-hidden="true" />
                                <h3 className="text-[13px] font-semibold tracking-[-0.005em] text-[var(--lp-ink)]">
                                    {lane.title}
                                </h3>
                            </div>
                            <span className="rounded-full border border-[var(--lp-line)] bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium leading-4 text-[var(--lp-ink-soft)]">
                                {lane.cards.length}
                            </span>
                        </header>

                        <Droppable droppableId={lane.id}>
                            {(provided, snapshot) => (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    className={cn(
                                        'flex min-h-[96px] flex-1 flex-col gap-2.5 rounded-lg transition-colors',
                                        snapshot.isDraggingOver && 'landing-lane-over',
                                    )}
                                >
                                    {lane.cards.map((card, index) => (
                                        <KanbanCard key={card.id} card={card} index={index} />
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </section>
                ))}
            </div>
        </DragDropContext>
    );
};

export default LandingBoard;
