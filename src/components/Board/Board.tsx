import { DragDropContext, type DropResult } from '@hello-pangea/dnd';

import type { SwimLane as SwimLaneModel } from '@/lib/constants/board';

import SwimLane from './SwimLane';

interface BoardProps {
    lanes: SwimLaneModel[];
    onMoveCard: (cardId: string, toLaneId: string, toIndex: number) => void;
}

const Board = ({ lanes, onMoveCard }: BoardProps) => {
    const handleDragEnd = (result: DropResult) => {
        const { destination, draggableId, source } = result;

        if (!destination) {
            return;
        }

        if (destination.droppableId === source.droppableId && destination.index === source.index) {
            return;
        }

        onMoveCard(draggableId, destination.droppableId, destination.index);
    };

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex h-full items-start gap-4 overflow-auto pb-1">
                {lanes.map((lane) => (
                    <SwimLane key={lane.id} lane={lane} />
                ))}
            </div>
        </DragDropContext>
    );
};

export default Board;
