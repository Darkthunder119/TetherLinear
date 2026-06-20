import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


const AddNewTask = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium',
        assignee: '',
        dueDate: '',
        tags: [] as string[],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission here
    };

    const priorityOptions = ['low', 'medium', 'high'];
    const assigneeOptions = ['Alice Chen', 'Bob Smith', 'Carol Johnson', 'David Lee'];

    return (
        <div className="min-h-screen bg-surface">
            <div className="max-w-2xl mx-auto px-4 lg:px-8 py-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-headline-lg">Create New Task</CardTitle>
                        <CardDescription>Add a new task to the sprint backlog</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Title */}
                            <div className="space-y-2">
                                <Label variant="required" htmlFor="title">
                                    Task Title
                                </Label>
                                <Input
                                    id="title"
                                    placeholder="Enter task title"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    placeholder="Describe the task in detail"
                                    rows={5}
                                    className="w-full rounded border border-outline-variant bg-white px-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-variant transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            {/* Priority & Assignee */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Priority */}
                                <div className="space-y-2">
                                    <Label htmlFor="priority">Priority</Label>
                                    <select
                                        id="priority"
                                        className="w-full rounded border border-outline-variant bg-white px-3 py-2 text-body-md text-on-surface transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    >
                                        {priorityOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt.charAt(0).toUpperCase() + opt.slice(1)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Assignee */}
                                <div className="space-y-2">
                                    <Label htmlFor="assignee">Assign To</Label>
                                    <select
                                        id="assignee"
                                        className="w-full rounded border border-outline-variant bg-white px-3 py-2 text-body-md text-on-surface transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        value={formData.assignee}
                                        onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                                    >
                                        <option value="">Select assignee</option>
                                        {assigneeOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Due Date */}
                            <div className="space-y-2">
                                <Label htmlFor="dueDate">Due Date</Label>
                                <Input
                                    id="dueDate"
                                    type="date"
                                    value={formData.dueDate}
                                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                />
                            </div>

                            {/* Tags */}
                            <div className="space-y-2">
                                <Label>Tags</Label>
                                <div className="flex flex-wrap gap-2 p-3 border border-outline-variant rounded bg-white">
                                    {['bug', 'feature', 'documentation', 'refactor'].map((tag) => (
                                        <Badge
                                            key={tag}
                                            variant={formData.tags.includes(tag) ? 'default' : 'outline'}
                                            className="cursor-pointer"
                                            onClick={() =>
                                                setFormData({
                                                    ...formData,
                                                    tags: formData.tags.includes(tag)
                                                        ? formData.tags.filter((t) => t !== tag)
                                                        : [...formData.tags, tag],
                                                })
                                            }
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-4 border-t border-border">
                                <Button type="submit" variant="default">
                                    Create Task
                                </Button>
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AddNewTask;
