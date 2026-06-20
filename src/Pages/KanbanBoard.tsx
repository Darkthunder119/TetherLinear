import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const KanbanBoard = () => {
    const mockTasks = {
        'To Do': [
            { id: 1, title: 'Design API endpoints', priority: 'high', assignee: 'Alice' },
            { id: 2, title: 'Write database schema', priority: 'medium', assignee: 'Bob' },
            { id: 3, title: 'Setup CI/CD pipeline', priority: 'high', assignee: 'Carol' },
        ],
        'In Progress': [
            { id: 4, title: 'Implement authentication', priority: 'high', assignee: 'David' },
            { id: 5, title: 'Create user dashboard', priority: 'medium', assignee: 'Alice' },
            { id: 6, title: 'Build notification system', priority: 'low', assignee: 'Bob' },
        ],
        'Done': [
            { id: 7, title: 'Project setup', priority: 'medium', assignee: 'Carol' },
            { id: 8, title: 'Define requirements', priority: 'medium', assignee: 'David' },
            { id: 9, title: 'Create design mockups', priority: 'medium', assignee: 'Alice' },
            { id: 10, title: 'Team kickoff meeting', priority: 'low', assignee: 'Bob' },
        ],
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return 'destructive';
            case 'medium':
                return 'warning';
            case 'low':
                return 'secondary';
            default:
                return 'default';
        }
    };

    const Column = ({ title, tasks }: { title: string; tasks: (typeof mockTasks)['To Do'] }) => (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <h2 className="text-headline-md text-on-surface">{title}</h2>
                <span className="bg-outline text-on-surface rounded-full px-3 py-1 text-label-md font-semibold">
                    {tasks.length}
                </span>
            </div>
            <div className="space-y-3 bg-surface-container rounded-lg p-4 min-h-96">
                {tasks.map((task) => (
                    <Card
                        key={task.id}
                        className="cursor-pointer hover:border-primary hover:shadow-md transition-all group border-l-4 border-l-outline hover:border-l-primary"
                    >
                        <CardContent className="p-4">
                            <p className="text-body-md font-semibold text-on-surface mb-3 group-hover:text-primary transition-colors">
                                {task.title}
                            </p>
                            <div className="flex items-center justify-between">
                                <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                                    {task.priority}
                                </Badge>
                                <Avatar className="h-6 w-6">
                                    <AvatarFallback className="text-xs bg-primary text-white">
                                        {task.assignee.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );

    return (
        <div>
            <Sidebar activePage="kanban" />
            <TopBar title="Kanban Board" />
            <main className="ml-0 md:ml-64 min-h-screen pt-24 px-6 md:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-headline-xl text-on-surface mb-2">Sprint Kanban Board</h1>
                    <p className="text-body-md text-on-surface-variant">Manage tasks across different stages</p>
                </div>

                {/* Kanban Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
                    {Object.entries(mockTasks).map(([columnName, tasks]) => (
                        <Column key={columnName} title={columnName} tasks={tasks} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default KanbanBoard;
