import { Draggable } from '@hello-pangea/dnd';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { AvatarTone, KanbanCard as KanbanCardModel, Priority } from '@/lib/constants/board';
import { cn } from '@/lib/utils';

import Tag from './Tag';

const PRIORITY_DOTS: Record<Priority, string> = {
    low: 'bg-outline-variant',
    medium: 'bg-primary',
    high: 'bg-warning',
    urgent: 'bg-error',
};

const AVATAR_TONES: Record<AvatarTone, string> = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-700',
    rose: 'bg-rose-100 text-rose-700',
    violet: 'bg-violet-100 text-violet-700',
    slate: 'bg-slate-200 text-slate-700',
};

interface KanbanCardProps {
    card: KanbanCardModel;
    index: number;
}

const KanbanCard = ({ card, index }: KanbanCardProps) => (
    <Draggable draggableId={card.id} index={index}>
        {(provided, snapshot) => (
            <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                style={provided.draggableProps.style}
                className="cursor-grab rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:cursor-grabbing"
            >
                <article
                    className={cn(
                        'rounded-lg border border-outline-variant bg-surface-container-lowest p-3.5 shadow-sm transition duration-150',
                        snapshot.isDragging
                            ? 'rotate-1 scale-[1.02] border-primary/40 shadow-2xl'
                            : 'hover:border-primary/30 hover:shadow-md',
                    )}
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-1.5">
                            {card.priority && (
                                <>
                                    <span
                                        className={cn(
                                            'h-1.5 w-1.5 shrink-0 rounded-full',
                                            PRIORITY_DOTS[card.priority],
                                        )}
                                        aria-hidden="true"
                                    />
                                    <span className="sr-only">{card.priority} priority</span>
                                </>
                            )}
                            <span className="truncate font-mono text-[11px] font-medium text-outline">{card.key}</span>
                        </div>

                        {card.assignee && (
                            <Avatar className="h-6 w-6 border border-white">
                                <AvatarFallback
                                    className={cn('text-[9px] font-semibold', AVATAR_TONES[card.assignee.tone])}
                                >
                                    {card.assignee.initials}
                                </AvatarFallback>
                            </Avatar>
                        )}
                    </div>

                    <h4 className="mt-2 text-body-md font-medium leading-snug text-on-surface">{card.title}</h4>

                    {card.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {card.tags.map((tag) => (
                                <Tag key={tag.id} tag={tag} />
                            ))}
                        </div>
                    )}
                </article>
            </div>
        )}
    </Draggable>
);

export default KanbanCard;
