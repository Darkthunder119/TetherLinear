import { useState } from 'react';

import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';
import { Button } from '@/components/ui/button';

const AddNewTask = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'low',
        assignee: 'Unassigned',
        storyPoints: 3,
        sprint: 'Sprint 24 - Current',
        epic: 'Performance Optimization',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div>
            <Sidebar activePage="new-ticket" />
            <TopBar title="Create Ticket" />
            <main className="ml-0 md:ml-64 min-h-screen pt-24 px-6 md:px-8">
                <div className="mb-8">
                    <nav className="flex items-center gap-2 text-label-md text-on-surface-variant mb-4">
                        <span>Projects</span>
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                        <span>Mobile App v2</span>
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                        <span className="text-on-surface">New Ticket</span>
                    </nav>
                    <h2 className="font-headline-xl text-headline-xl text-on-surface">Create Ticket</h2>
                </div>

                <form className="space-y-8" onSubmit={handleSubmit}>
                    {/* Section 1: Core Details */}
                    <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm space-y-6">
                        {/* Title Field */}
                        <div>
                            <label
                                className="block font-label-md text-label-md text-on-surface-variant mb-2"
                                htmlFor="title"
                            >
                                Ticket Title
                            </label>
                            <input
                                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                id="title"
                                name="title"
                                placeholder="e.g., Fix navigation jitter on iOS"
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        {/* Rich Text Description */}
                        <div>
                            <label
                                className="block font-label-md text-label-md text-on-surface-variant mb-2"
                                htmlFor="description"
                            >
                                Description
                            </label>
                            <div className="border border-outline-variant rounded-lg overflow-hidden focus-within:border-primary transition-all">
                                <div className="flex items-center gap-1 p-2 bg-surface-container-low border-b border-outline-variant">
                                    <button
                                        className="p-1 hover:bg-surface-container-high rounded cursor-pointer"
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined text-xl">format_bold</span>
                                    </button>
                                    <button
                                        className="p-1 hover:bg-surface-container-high rounded cursor-pointer"
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined text-xl">format_italic</span>
                                    </button>
                                    <button
                                        className="p-1 hover:bg-surface-container-high rounded cursor-pointer"
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined text-xl">format_list_bulleted</span>
                                    </button>
                                    <button
                                        className="p-1 hover:bg-surface-container-high rounded cursor-pointer"
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined text-xl">link</span>
                                    </button>
                                    <button
                                        className="p-1 hover:bg-surface-container-high rounded cursor-pointer"
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined text-xl">code</span>
                                    </button>
                                </div>
                                <textarea
                                    className="w-full bg-surface p-4 text-body-md focus:ring-0 border-none outline-none resize-none"
                                    id="description"
                                    placeholder="Provide context, reproduction steps, or technical requirements..."
                                    rows={6}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Metadata Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Assignee Selection */}
                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
                            <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                                Assignee
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none bg-surface-container-low border border-outline-variant rounded-lg pl-4 pr-10 py-3 text-body-md focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                    value={formData.assignee}
                                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                                >
                                    <option>Unassigned</option>
                                    <option>Sarah Johnson (Design)</option>
                                    <option>Marcus Chen (Backend)</option>
                                    <option>Lena Petrova (Frontend)</option>
                                    <option>David Miller (QA)</option>
                                </select>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
                                    expand_more
                                </span>
                            </div>
                        </div>

                        {/* Story Points */}
                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
                            <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                                Story Points
                            </label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 5, 8].map((point) => (
                                    <button
                                        key={point}
                                        className={`flex-1 py-2 text-body-md border rounded-lg transition-all ${
                                            formData.storyPoints === point
                                                ? 'bg-primary/10 border-primary text-primary font-bold'
                                                : 'border-outline-variant hover:border-primary hover:text-primary'
                                        }`}
                                        onClick={() => setFormData({ ...formData, storyPoints: point })}
                                        type="button"
                                    >
                                        {point}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Priority Radio Group */}
                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm col-span-1 md:col-span-2">
                            <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                                Priority Level
                            </label>
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { value: 'low', label: 'Low', icon: 'arrow_downward', color: 'text-secondary' },
                                    {
                                        value: 'medium',
                                        label: 'Medium',
                                        icon: 'horizontal_rule',
                                        color: 'text-on-tertiary-container',
                                    },
                                    { value: 'high', label: 'High', icon: 'priority_high', color: 'text-error' },
                                    { value: 'urgent', label: 'Urgent', icon: 'warning', color: 'text-error' },
                                ].map((priority) => (
                                    <label
                                        key={priority.value}
                                        className="flex-1 min-w-[120px] relative cursor-pointer group"
                                    >
                                        <input
                                            className="peer sr-only"
                                            name="priority"
                                            type="radio"
                                            value={priority.value}
                                            checked={formData.priority === priority.value}
                                            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        />
                                        <div
                                            className={`p-3 border rounded-lg flex flex-col items-center gap-1 transition-all ${
                                                formData.priority === priority.value
                                                    ? priority.value === 'urgent' || priority.value === 'high'
                                                        ? 'border-error bg-error-container/20'
                                                        : 'border-primary bg-primary/5'
                                                    : 'border-outline-variant group-hover:border-primary'
                                            }`}
                                        >
                                            <span className={`material-symbols-outlined text-xl ${priority.color}`}>
                                                {priority.icon}
                                            </span>
                                            <span className="text-body-sm">{priority.label}</span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Sprint/Epic Selection */}
                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
                            <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                                Sprint
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-10 py-3 text-body-md focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                    value={formData.sprint}
                                    onChange={(e) => setFormData({ ...formData, sprint: e.target.value })}
                                >
                                    <option>Sprint 24 - Current</option>
                                    <option>Sprint 25 - Next</option>
                                    <option>Backlog</option>
                                </select>
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                                    calendar_today
                                </span>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
                                    expand_more
                                </span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
                            <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                                Epic
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-10 py-3 text-body-md focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                    value={formData.epic}
                                    onChange={(e) => setFormData({ ...formData, epic: e.target.value })}
                                >
                                    <option>Performance Optimization</option>
                                    <option>UI Refactor</option>
                                    <option>User Authentication</option>
                                    <option>None</option>
                                </select>
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                                    bookmark
                                </span>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
                                    expand_more
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Attachments */}
                    <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
                        <label className="block font-label-md text-label-md text-on-surface-variant mb-4">
                            Attachments
                        </label>
                        <div className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                            <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-secondary text-2xl">upload_file</span>
                            </div>
                            <p className="text-body-md font-semibold text-on-surface">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-label-md text-on-surface-variant mt-1">PNG, JPG or PDF (max 10MB)</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-4 py-6">
                        <Button type="button" variant="outline">
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-primary text-on-primary hover:bg-opacity-95 shadow-lg shadow-primary/20 flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                                add
                            </span>
                            Create Ticket
                        </Button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddNewTask;
