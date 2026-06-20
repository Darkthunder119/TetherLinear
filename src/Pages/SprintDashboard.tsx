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

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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

    const teamMembers = [
        { id: 1, name: 'Elena Rodriguez', role: 'Senior Frontend', tasks: 8 },
        { id: 2, name: 'Marcus Chen', role: 'Backend Lead', tasks: 5 },
        { id: 3, name: 'Sarah Jenkins', role: 'Full Stack', tasks: 12 },
        { id: 4, name: 'Alex Rivera', role: 'Engineer', tasks: 14 },
    ];

    const productivityData = [
        { name: 'Mon', value: 8 },
        { name: 'Tue', value: 12 },
        { name: 'Wed', value: 10 },
        { name: 'Thu', value: 14 },
        { name: 'Fri', value: 18 },
        { name: 'Sat', value: 6 },
        { name: 'Sun', value: 4 },
    ];

    const taskDistribution = [
        { name: 'Completed', value: 34, color: '#00a86b' },
        { name: 'In Progress', value: 12, color: '#ffc006' },
        { name: 'To Do', value: 4, color: '#64748b' },
    ];

    const recentActivity = [
        { id: 1, user: 'Elena Rodriguez', action: 'updated TK-1567', time: '2 hours ago' },
        { id: 2, user: 'Sydnee', action: 'saved publicly on TK-1567', time: '3 hours ago' },
        { id: 3, user: 'Marcus Chen', action: 'completed on TK-4589', time: 'Yesterday' },
        { id: 4, user: 'Sarah Jenkins', action: 'assigned', time: '2 days ago' },
    ];

    return (
        <div className="flex-1 overflow-auto">
            <div className="p-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-headline-xl text-on-surface mb-2">{sprintData.name}</h1>
                    <p className="text-body-md text-on-surface-variant">
                        {sprintData.startDate} – {sprintData.endDate}
                    </p>
                </div>

                {/* Sprint Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md text-primary">{sprintData.progress}%</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-body-sm text-on-surface-variant">Progress</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">{sprintData.completedTasks}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-body-sm text-on-surface-variant">Tasks Completed</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">{sprintData.velocity}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-body-sm text-on-surface-variant">Sprint Velocity</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-headline-md">68%</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-body-sm text-on-surface-variant">On Track</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                    {/* Tickets Owned by People */}
                    <Card className="col-span-2">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-headline-md">Tickets Owned by People</CardTitle>
                                    <CardDescription>Current sprint assignments</CardDescription>
                                </div>
                                <Button variant="link" className="text-primary text-body-sm">
                                    View All Teams
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                {teamMembers.map((member) => (
                                    <Card key={member.id} className="border-l-4 border-l-primary">
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <Avatar className="h-12 w-12 bg-primary flex-shrink-0">
                                                <AvatarFallback className="bg-primary text-white">
                                                    {member.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <p className="text-label-md font-semibold text-on-surface">
                                                    {member.name}
                                                </p>
                                                <p className="text-body-sm text-on-surface-variant">{member.role}</p>
                                                <p className="text-headline-md font-bold text-primary mt-2">
                                                    {member.tasks}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Task Status Pie Chart */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-headline-md">Status</CardTitle>
                            <CardDescription>Distribution</CardDescription>
                        </CardHeader>
                        <CardContent className="h-64 flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={taskDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        dataKey="value"
                                    >
                                        {taskDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-3 gap-6">
                    {/* Expected Productivity */}
                    <Card className="col-span-2">
                        <CardHeader>
                            <CardTitle className="text-headline-md">Expected Productivity</CardTitle>
                            <CardDescription>Sprint burndown over time (based on historical velocity)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={productivityData}>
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

                    {/* Recent Activity */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-headline-md">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="flex gap-3 pb-3 border-b border-border last:border-0">
                                    <Avatar className="h-8 w-8 bg-primary flex-shrink-0">
                                        <AvatarFallback className="bg-primary text-white text-xs">
                                            {activity.user.charAt(0)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-body-sm text-on-surface">
                                            <span className="font-semibold">{activity.user}</span> {activity.action}
                                        </p>
                                        <p className="text-body-sm text-on-surface-variant">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SprintDashboard;
