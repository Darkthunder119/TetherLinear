import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const SprintDashboard = () => {
    const sprintData = {
        name: 'Sprint 15',
        startDate: 'Jun 17, 2026',
        endDate: 'Jun 30, 2026',
        progress: 68,
        completedTasks: 34,
        totalTasks: 50,
        velocity: 42,
    };

    const taskData = [
        { name: 'Mon', value: 8 },
        { name: 'Tue', value: 12 },
        { name: 'Wed', value: 10 },
        { name: 'Thu', value: 14 },
        { name: 'Fri', value: 18 },
        { name: 'Sat', value: 6 },
        { name: 'Sun', value: 4 },
    ];

    const taskStatusData = [
        { name: 'Completed', value: 34, color: '#00a86b' },
        { name: 'In Progress', value: 12, color: '#ffc006' },
        { name: 'To Do', value: 4, color: '#64748b' },
    ];

    const teamMembers = [
        { id: 1, name: 'Alice Chen', role: 'Frontend', tasks: 8, status: 'active' },
        { id: 2, name: 'Bob Smith', role: 'Backend', tasks: 12, status: 'active' },
        { id: 3, name: 'Carol Johnson', role: 'DevOps', tasks: 5, status: 'active' },
        { id: 4, name: 'David Lee', role: 'QA', tasks: 9, status: 'active' },
    ];

    return (
        <div className="min-h-screen bg-surface">
            <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-headline-xl text-on-surface mb-2">{sprintData.name}</h1>
                    <p className="text-body-md text-on-surface-variant">
                        {sprintData.startDate} – {sprintData.endDate}
                    </p>
                </div>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    {/* Sprint Progress */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">Progress</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-primary">{sprintData.progress}%</div>
                            <div className="w-full bg-surface-container rounded-full h-2 mt-3">
                                <div
                                    className="bg-primary rounded-full h-2 transition-all"
                                    style={{ width: `${sprintData.progress}%` }}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Completed Tasks */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">Completed</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-success">{sprintData.completedTasks}</div>
                            <p className="text-body-sm text-on-surface-variant">of {sprintData.totalTasks} tasks</p>
                        </CardContent>
                    </Card>

                    {/* Sprint Velocity */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">Velocity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-primary">{sprintData.velocity}</div>
                            <p className="text-body-sm text-on-surface-variant">story points</p>
                        </CardContent>
                    </Card>

                    {/* Days Remaining */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">Days Left</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-tertiary">8</div>
                            <p className="text-body-sm text-on-surface-variant">until sprint end</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Tasks Completed Over Time */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-headline-md">Tasks Completed</CardTitle>
                            <CardDescription>Daily progress this week</CardDescription>
                        </CardHeader>
                        <CardContent className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={taskData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                    <XAxis dataKey="name" stroke="var(--color-on-surface-variant)" />
                                    <YAxis stroke="var(--color-on-surface-variant)" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'white',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: '4px',
                                        }}
                                    />
                                    <Bar dataKey="value" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Task Status Distribution */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-headline-md">Status</CardTitle>
                            <CardDescription>Task distribution</CardDescription>
                        </CardHeader>
                        <CardContent className="h-80 flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={taskStatusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        dataKey="value"
                                    >
                                        {taskStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Team Members */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-headline-md">Team Progress</CardTitle>
                        <CardDescription>Individual task assignments and completion status</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-border">
                                        <th className="text-left py-3 px-4 text-label-md text-on-surface-variant font-semibold">
                                            Name
                                        </th>
                                        <th className="text-left py-3 px-4 text-label-md text-on-surface-variant font-semibold">
                                            Role
                                        </th>
                                        <th className="text-left py-3 px-4 text-label-md text-on-surface-variant font-semibold">
                                            Tasks
                                        </th>
                                        <th className="text-left py-3 px-4 text-label-md text-on-surface-variant font-semibold">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teamMembers.map((member) => (
                                        <tr
                                            key={member.id}
                                            className="border-b border-border hover:bg-surface-container transition-colors"
                                        >
                                            <td className="py-3 px-4 text-body-md text-on-surface">{member.name}</td>
                                            <td className="py-3 px-4 text-body-md text-on-surface-variant">
                                                {member.role}
                                            </td>
                                            <td className="py-3 px-4 text-body-md text-on-surface">{member.tasks}</td>
                                            <td className="py-3 px-4">
                                                <Badge variant="success">{member.status}</Badge>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default SprintDashboard;
