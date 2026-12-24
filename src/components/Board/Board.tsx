import { DragDropContext } from '@hello-pangea/dnd';

import type { SwimLane as SwimLaneModel } from '@/lib/constants/board';
import { createBoardDragEndHandler } from '@/lib/helpers/boardDrag';

import SwimLane from './SwimLane';

interface BoardProps {
    lanes: SwimLaneModel[];
    onMoveCard: (cardId: string, toLaneId: string, toIndex: number) => void;
    collapseLane: (laneId: string) => void;
}

const Board = ({ lanes, onMoveCard, collapseLane }: BoardProps) => {
    const handleDragEnd = createBoardDragEndHandler(onMoveCard);

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex h-full flex-wrap items-start gap-4 overflow-auto pb-1 md:flex-nowrap">
                {lanes.map((lane) => (
                    <SwimLane key={lane.id} lane={lane} collapseLane={collapseLane} />
                ))}
            </div>
        </DragDropContext>
    );
};

export default Board;
