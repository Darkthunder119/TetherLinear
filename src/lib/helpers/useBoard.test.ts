import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { KanbanCard, SwimLane } from '@/lib/constants/board';
import { useBoard } from '@/lib/helpers/useBoard';

const makeCard = (id: string, laneId: string): KanbanCard => ({
    id,
    key: `TT-${id.toUpperCase()}`,
    title: `Card ${id}`,
    laneId,
    tags: [],
});

const makeLane = (id: string, cards: KanbanCard[]): SwimLane => ({
    id,
    title: id,
    icon: 'circle',
    accent: 'slate',
    isCollapsed: false,
    cards,
});

const buildLanes = (): SwimLane[] => [
    makeLane('todo', [makeCard('a', 'todo'), makeCard('b', 'todo'), makeCard('c', 'todo')]),
    makeLane('doing', [makeCard('d', 'doing')]),
    makeLane('done', []),
];

const getLane = (lanes: SwimLane[], laneId: string): SwimLane => {
    const lane = lanes.find((item) => item.id === laneId);

    if (!lane) {
        throw new Error(`Lane ${laneId} not found`);
    }

    return lane;
};

const getCardIds = (lanes: SwimLane[], laneId: string): string[] => getLane(lanes, laneId).cards.map((card) => card.id);

describe('useBoard', () => {
    it('moves a card to another lane at the requested index and updates its laneId', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));

        act(() => {
            result.current.moveCard('a', 'doing', 1);
        });

        expect(getCardIds(result.current.lanes, 'todo')).toEqual(['b', 'c']);
        expect(getCardIds(result.current.lanes, 'doing')).toEqual(['d', 'a']);
        expect(getLane(result.current.lanes, 'doing').cards[1].laneId).toBe('doing');
    });

    it('reorders cards within the same lane', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));

        act(() => {
            result.current.moveCard('c', 'todo', 0);
        });

        expect(getCardIds(result.current.lanes, 'todo')).toEqual(['c', 'a', 'b']);

        act(() => {
            result.current.moveCard('c', 'todo', 2);
        });

        expect(getCardIds(result.current.lanes, 'todo')).toEqual(['a', 'b', 'c']);
    });

    it('drops a card into an empty lane', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));

        act(() => {
            result.current.moveCard('d', 'done', 0);
        });

        expect(getCardIds(result.current.lanes, 'doing')).toEqual([]);
        expect(getCardIds(result.current.lanes, 'done')).toEqual(['d']);
    });

    it('clamps a target index beyond the end of the lane', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));

        act(() => {
            result.current.moveCard('a', 'doing', 99);
        });

        expect(getCardIds(result.current.lanes, 'doing')).toEqual(['d', 'a']);
    });

    it('ignores moves for unknown cards or lanes', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));
        const initialLanes = result.current.lanes;

        act(() => {
            result.current.moveCard('missing', 'doing', 0);
            result.current.moveCard('a', 'missing', 0);
        });

        expect(result.current.lanes).toBe(initialLanes);
    });

    it('does not change state when a card is dropped in its current position', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));
        const initialLanes = result.current.lanes;

        act(() => {
            result.current.moveCard('b', 'todo', 1);
        });

        expect(result.current.lanes).toBe(initialLanes);
    });

    it('does not mutate the initial lanes', () => {
        const initialLanes = buildLanes();
        const { result } = renderHook(() => useBoard(initialLanes));

        act(() => {
            result.current.moveCard('a', 'done', 0);
        });

        expect(getCardIds(initialLanes, 'todo')).toEqual(['a', 'b', 'c']);
        expect(getCardIds(initialLanes, 'done')).toEqual([]);
    });

    it('collapses and expands a lane without affecting other lanes', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));

        act(() => {
            result.current.collapseLane('doing');
        });

        expect(getLane(result.current.lanes, 'doing').isCollapsed).toBe(true);
        expect(getLane(result.current.lanes, 'todo').isCollapsed).toBe(false);
        expect(getLane(result.current.lanes, 'done').isCollapsed).toBe(false);

        act(() => {
            result.current.collapseLane('doing');
        });

        expect(getLane(result.current.lanes, 'doing').isCollapsed).toBe(false);
    });

    it('ignores collapse requests for unknown lanes', () => {
        const { result } = renderHook(() => useBoard(buildLanes()));
        const initialLanes = result.current.lanes;

        act(() => {
            result.current.collapseLane('missing');
        });

        expect(result.current.lanes).toBe(initialLanes);
    });
});
