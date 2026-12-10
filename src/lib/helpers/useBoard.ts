import { useCallback, useState } from 'react';

import { BOARD_LANES, type SwimLane } from '@/lib/constants/board';

const cloneLanes = (lanes: SwimLane[]): SwimLane[] => lanes.map((lane) => ({ ...lane, cards: [...lane.cards] }));

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const useBoard = (initialLanes: SwimLane[] = BOARD_LANES) => {
    const [lanes, setLanes] = useState<SwimLane[]>(() => cloneLanes(initialLanes));

    const collapseLane = useCallback((laneId: string) => {
        setLanes((current) => {
            if (!current.some((lane) => lane.id === laneId)) {
                return current;
            }

            return current.map((lane) => (lane.id === laneId ? { ...lane, isCollapsed: !lane.isCollapsed } : lane));
        });
    }, []);

    const moveCard = useCallback((cardId: string, toLaneId: string, toIndex: number) => {
        setLanes((current) => {
            const sourceLane = current.find((lane) => lane.cards.some((card) => card.id === cardId));
            const targetLane = current.find((lane) => lane.id === toLaneId);

            if (!sourceLane || !targetLane) {
                return current;
            }

            const currentIndex = sourceLane.cards.findIndex((card) => card.id === cardId);

            if (sourceLane.id === targetLane.id && currentIndex === toIndex) {
                return current;
            }

            const card = sourceLane.cards[currentIndex];
            const next = cloneLanes(current);
            const nextSource = next.find((lane) => lane.id === sourceLane.id);
            const nextTarget = next.find((lane) => lane.id === targetLane.id);

            if (!card || !nextSource || !nextTarget) {
                return current;
            }

            nextSource.cards = nextSource.cards.filter((item) => item.id !== cardId);
            nextTarget.cards.splice(clamp(toIndex, 0, nextTarget.cards.length), 0, { ...card, laneId: toLaneId });

            return next;
        });
    }, []);

    return { lanes, moveCard, collapseLane };
};
