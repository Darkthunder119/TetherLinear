import { DragDropContext, type DropResult } from '@hello-pangea/dnd';

import type { SwimLane as SwimLaneModel } from '@/lib/constants/board';

import SwimLane from './SwimLane';

interface BoardProps {
    lanes: SwimLaneModel[];
    onMoveCard: (cardId: string, toLaneId: string, toIndex: number) => void;
    collapseLane: (laneId: string) => void;
}

const Board = ({ lanes, onMoveCard, collapseLane }: BoardProps) => {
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
            <div className="flex h-full flex-wrap items-start gap-4 overflow-auto pb-1 [contain:paint] md:flex-nowrap">
                {lanes.map((lane) => (
                    <SwimLane key={lane.id} lane={lane} collapseLane={collapseLane} />
                ))}
            </div>
        </DragDropContext>
    );
};

export default Board;
