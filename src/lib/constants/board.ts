export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type TagTone = 'blue' | 'green' | 'amber' | 'red' | 'violet' | 'slate';

export type AvatarTone = 'blue' | 'green' | 'amber' | 'rose' | 'violet' | 'slate';

export type LaneAccent = 'slate' | 'blue' | 'amber' | 'green';

export interface Tag {
    id: string;
    label: string;
    tone: TagTone;
}

export interface Assignee {
    name: string;
    initials: string;
    tone: AvatarTone;
}

export interface KanbanCard {
    id: string;
    key: string;
    title: string;
    laneId: string;
    priority?: Priority;
    tags: Tag[];
    assignee?: Assignee;
}

export interface SwimLane {
    id: string;
    title: string;
    icon: string;
    accent: LaneAccent;
    isCollapsed: boolean;
    cards: KanbanCard[];
}

const PRIYA: Assignee = { name: 'Priya Sharma', initials: 'PS', tone: 'violet' };
const MARCO: Assignee = { name: 'Marco Ruiz', initials: 'MR', tone: 'amber' };
const DANA: Assignee = { name: 'Dana Lee', initials: 'DL', tone: 'blue' };
const ALEX: Assignee = { name: 'Alex Chen', initials: 'AC', tone: 'green' };

const FEATURE: Tag = { id: 'feature', label: 'Feature', tone: 'blue' };
const IMPROVEMENT: Tag = { id: 'improvement', label: 'Improvement', tone: 'green' };
const DESIGN: Tag = { id: 'design', label: 'Design', tone: 'violet' };
const AUTH: Tag = { id: 'auth', label: 'Auth', tone: 'violet' };
const PERFORMANCE: Tag = { id: 'performance', label: 'Performance', tone: 'amber' };
const BACKEND: Tag = { id: 'backend', label: 'Backend', tone: 'slate' };
const FRONTEND: Tag = { id: 'frontend', label: 'Frontend', tone: 'slate' };
const BUG: Tag = { id: 'bug', label: 'Bug', tone: 'red' };
const ACCESSIBILITY: Tag = { id: 'accessibility', label: 'Accessibility', tone: 'green' };

export const BOARD_LANES: SwimLane[] = [
    {
        id: 'todo',
        title: 'To Do',
        icon: 'radio_button_unchecked',
        accent: 'slate',
        isCollapsed: false,
        cards: [
            {
                id: 'card-101',
                key: 'TT-101',
                title: 'Add GitHub OAuth to workspace sign-in',
                laneId: 'todo',
                priority: 'high',
                tags: [FEATURE, AUTH],
                assignee: PRIYA,
            },
            {
                id: 'card-102',
                key: 'TT-102',
                title: 'Design an empty state for new boards',
                laneId: 'todo',
                priority: 'medium',
                tags: [DESIGN, IMPROVEMENT],
                assignee: MARCO,
            },
            {
                id: 'card-104',
                key: 'TT-104',
                title: 'Audit ticket list API response time',
                laneId: 'todo',
                priority: 'urgent',
                tags: [PERFORMANCE, BACKEND],
                assignee: DANA,
            },
        ],
    },
    {
        id: 'in-progress',
        title: 'In Progress',
        icon: 'timelapse',
        accent: 'blue',
        isCollapsed: false,
        cards: [
            {
                id: 'card-108',
                key: 'TT-108',
                title: 'Persist board columns to GraphQL',
                laneId: 'in-progress',
                priority: 'high',
                tags: [BACKEND, FEATURE],
                assignee: ALEX,
            },
            {
                id: 'card-109',
                key: 'TT-109',
                title: 'Reduce dashboard bundle size',
                laneId: 'in-progress',
                priority: 'urgent',
                tags: [PERFORMANCE, BUG],
                assignee: PRIYA,
            },
            {
                id: 'card-111',
                key: 'TT-111',
                title: 'Add keyboard drag support to cards',
                laneId: 'in-progress',
                priority: 'medium',
                tags: [ACCESSIBILITY, IMPROVEMENT],
                assignee: MARCO,
            },
        ],
    },
    {
        id: 'in-review',
        title: 'In Review',
        icon: 'visibility',
        accent: 'amber',
        isCollapsed: false,
        cards: [
            {
                id: 'card-115',
                key: 'TT-115',
                title: 'Wire ticket filters into the board view',
                laneId: 'in-review',
                priority: 'medium',
                tags: [FEATURE, FRONTEND],
                assignee: DANA,
            },
            {
                id: 'card-117',
                key: 'TT-117',
                title: 'Fix sidebar active state on nested routes',
                laneId: 'in-review',
                priority: 'high',
                tags: [BUG],
                assignee: ALEX,
            },
        ],
    },
    {
        id: 'done',
        title: 'Done',
        icon: 'check_circle',
        accent: 'green',
        isCollapsed: false,
        cards: [
            {
                id: 'card-121',
                key: 'TT-121',
                title: 'Set up Firebase auth providers',
                laneId: 'done',
                priority: 'high',
                tags: [AUTH, FEATURE],
                assignee: PRIYA,
            },
            {
                id: 'card-123',
                key: 'TT-123',
                title: 'Build reusable kanban card component',
                laneId: 'done',
                priority: 'medium',
                tags: [DESIGN, FRONTEND],
                assignee: MARCO,
            },
            {
                id: 'card-125',
                key: 'TT-125',
                title: 'Add toast notifications for mutations',
                laneId: 'done',
                priority: 'low',
                tags: [IMPROVEMENT],
                assignee: DANA,
            },
        ],
    },
];
