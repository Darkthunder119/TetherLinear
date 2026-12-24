import type { DropResult } from '@hello-pangea/dnd';

type MoveCard = (cardId: string, toLaneId: string, toIndex: number) => void;

export const createBoardDragEndHandler =
    (moveCard: MoveCard) =>
    (result: DropResult): void => {
        const { destination, draggableId, source } = result;

        if (!destination) {
            return;
        }

        if (destination.droppableId === source.droppableId && destination.index === source.index) {
            return;
        }

        moveCard(draggableId, destination.droppableId, destination.index);
    };
