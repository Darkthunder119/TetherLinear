import { FC } from 'react';

import { Link } from 'react-router-dom';

import Sidebar from '@/components/Sidebar/Sidebar';

const SprintDashboard: FC = () => {
    const teamMembers = [
        {
            id: 1,
            name: 'Elena Rodriguez',
            role: 'Senior Frontend',
            tickets: 8,
            status: 'online',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAivxI8laYIc52CcymZGYaRwO0KTCgAkfYH9zelDL7__DDpcxkJFBPGdu-toOwK9AzsS29Vh0NEFqjdCLBhWuzALouYY0HDOC5jDCtkVhzme7qOyvBU7-FxTzBcEF87I_gx-YEExwwaQ-ArWFNsREofYdJJAfLrg-N5_P2yNNPdETla-jeZ9DcED71hfCoc6uHl95OQx_Tvue2gFrnvl4vGLAQCvYoA2NFbmSXYxelndULETNTPe2-W1rM7GEdm04qHwdJlOPtZF6-y',
        },
        {
            id: 2,
            name: 'Marcus Chen',
            role: 'Product Designer',
            tickets: 5,
            status: 'idle',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-pwC43alhWuAjgcMQmKXYbAaqgoU0q0S-Wc-k89oFKOFK4NbRP5nqOlm405P5W9-ZOJjGTQ2v2twIVYG0HG3ovhvQXopOQK77jl2z5i3uE-YmmNQkcK9GiePS7gJ-uA1r0abFkg4msNheMWont4Cfd93zhoFB8-T_afHQk5WENiuL1m-9mwQwlp1wZi_UBcbb5dmQNzc9y6ZTgMjojABEMaNyFEi25YEBdm683A1mhRwEVLVF0WzmJExJd2vv1H1-UfaDTjC40TOO',
        },
        {
            id: 3,
            name: 'Sarah Jenkins',
            role: 'Backend Lead',
            tickets: 12,
            status: 'online',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEcBjFkUUkJ9t3MiZ-56L91DGwkmjgDaJLTd0BU3ytChKPlfXtVTpU-oGOu0UMFWPIyBTt4iVEqlO24cLLumKxyb45oxrITDKOBUqiuIB9pHTOzKecvQJyC7WH0sPbKzMtvUB4YAIgMPMeflwm8ZnrBvr4VXXmL0i4bD5LPwr6v54iMO_Y3rkMLxVbo4t0Xdy057WDGLbxBVdbdcH7tGmy9QSALZmxAFnXkF7czt4MVogzxedWzgjUEaYBPCLdDtdsPna7HBQjIDwV',
        },
        {
            id: 4,
            name: 'Alex Rivera',
            role: 'QA Engineer',
            tickets: 14,
            status: 'offline',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-KcaOV2KTN1cSI---mHUkCfJxjqKLY4RHAJKLBE7lfeB7gu69SF_RAr0aG74ga0EyCwc7tHLo8-Mp1NvJynApcufn4ZROyJbcL2g27EP4G23Jh-4fYOf8z9KZe9q4lW7nmXog5GVs691WfKxIQZe1QIteyBvwjab6vf_VlGFRRQhC2q-hHaUb4g7ET_mvFDoFH0YXIK1zYTSVXl-qxYmX9hK7_5nyCDdqqpNCnQ8h5-aBwY3H0rwXIV6IPXBDXJjUwKiHpT3Y96w9',
        },
    ];

    const activityFeed = [
        {
            id: 1,
            type: 'update',
            user: 'Elena Rodriguez',
            ticket: 'TETHER-104',
            status: 'In Review',
            time: '24 minutes ago',
            icon: 'edit',
        },
        {
            id: 2,
            type: 'priority',
            user: 'System',
            ticket: 'TETHER-89',
            description: 'due to deadline proximity',
            time: '2 hours ago',
            icon: 'priority_high',
        },
        {
            id: 3,
            type: 'comment',
            user: 'Marcus Chen',
            ticket: 'TETHER-112',
            comment: 'Updated the figma link with the latest iterations.',
            time: '5 hours ago',
            icon: 'comment',
        },
        {
            id: 4,
            type: 'completed',
            user: 'Sarah Jenkins',
            ticket: 'TETHER-92',
            time: 'Yesterday at 4:30 PM',
            icon: 'check_circle',
        },
    ];

    const statusColor = (status: string) => {
        switch (status) {
            case 'online':
                return 'bg-green-500';
            case 'idle':
                return 'bg-yellow-500';
            case 'offline':
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <div className="min-h-screen bg-surface">
            {/* Sidebar */}
            <Sidebar activePage="dashboard" />

            {/* Top Navigation */}
            <header className="fixed top-0 right-0 z-40 bg-surface border-b border-outline-variant flex justify-between items-center h-16 px-8 ml-64 left-0">
                <div className="flex items-center gap-6">
                    <h1 className="font-headline-md text-headline-md font-bold text-primary">Sprint Dashboard</h1>
                    <div className="hidden md:flex items-center bg-surface-container rounded-lg px-3 py-1.5 border border-outline-variant">
                        <span className="material-symbols-outlined text-outline text-sm">search</span>
                        <input
                            className="bg-transparent border-none focus:ring-0 text-body-sm w-64"
                            placeholder="Search tickets, people, or tags..."
                            type="text"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-all">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-all">
                        <span className="material-symbols-outlined">help</span>
                    </button>
                    <div className="h-8 w-8 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden border border-outline-variant">
                        <img className="w-full h-full object-cover" src={teamMembers[0].avatar} alt="User" />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="ml-64 pt-16 min-h-screen">
                <div className="p-8 max-w-[1440px] mx-auto space-y-6">
                    {/* Stats Bar */}
                    <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-surface-container-lowest border border-outline-variant border-l-4 border-l-primary rounded-xl p-5">
                            <p className="text-label-md text-outline mb-1 uppercase">Current Sprint</p>
                            <h3 className="font-headline-md text-headline-md font-bold text-on-surface">
                                Sprint 24: Phoenix
                            </h3>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant border-l-4 border-l-secondary rounded-xl p-5">
                            <p className="text-label-md text-outline mb-1 uppercase">Days Remaining</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-headline-lg font-bold text-on-surface">4</span>
                                <span className="text-body-sm text-on-surface-variant">of 14 days</span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant border-l-4 border-l-primary rounded-xl p-5">
                            <p className="text-label-md text-outline mb-1 uppercase">Total Velocity</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-headline-lg font-bold text-on-surface">142</span>
                                <span className="text-body-sm text-on-surface-variant">points committed</span>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest border border-outline-variant border-l-4 border-l-tertiary rounded-xl p-5">
                            <p className="text-label-md text-outline mb-1 uppercase">Tickets Completed</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-headline-lg font-bold text-on-surface">68%</span>
                                <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: '68%' }}></div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-12 gap-6">
                        {/* Left Column */}
                        <div className="col-span-12 lg:col-span-8 space-y-6">
                            {/* Tickets Owned by People */}
                            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                                <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                                    <h3 className="font-headline-md text-primary">Tickets Owned by People</h3>
                                    <button className="text-body-sm text-primary font-semibold hover:underline">
                                        View All Team
                                    </button>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {teamMembers.map((member) => (
                                            <div
                                                key={member.id}
                                                className="flex items-center gap-4 p-4 rounded-lg border border-outline-variant hover:shadow-lg hover:-translate-y-0.5 transition-all"
                                            >
                                                <div className="relative">
                                                    <img
                                                        className="w-12 h-12 rounded-full object-cover"
                                                        src={member.avatar}
                                                        alt={member.name}
                                                    />
                                                    <div
                                                        className={`absolute -bottom-1 -right-1 w-4 h-4 ${statusColor(member.status)} border-2 border-white rounded-full`}
                                                    ></div>
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-semibold text-on-surface">{member.name}</h4>
                                                    <p className="text-body-sm text-on-surface-variant">
                                                        {member.role}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-headline-md font-bold text-primary">
                                                        {member.tickets}
                                                    </span>
                                                    <p
                                                        className={`text-[10px] uppercase font-bold ${member.tickets > 10 ? 'text-error' : 'text-on-surface-variant'}`}
                                                    >
                                                        {member.tickets > 10 ? 'Overloaded' : 'Tickets'}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Burndown Chart */}
                            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="font-headline-md text-primary">Expected Productivity</h3>
                                        <p className="text-body-sm text-on-surface-variant">
                                            Sprint burndown and projection based on historical velocity.
                                        </p>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-primary"></span>
                                            <span className="text-[10px] uppercase font-bold">Actual</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-outline-variant"></span>
                                            <span className="text-[10px] uppercase font-bold">Ideal</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="h-64 flex items-end justify-between gap-1 relative px-4">
                                    {[95, 88, 80, 72, 65, 58, 48, 42, 35, 28, 15, 0].map((height, idx) => (
                                        <div
                                            key={idx}
                                            className="w-1/12 rounded-t-sm relative group cursor-pointer transition-all"
                                            style={{
                                                height: `${height}%`,
                                                backgroundColor:
                                                    idx < 8 ? `rgba(37, 99, 235, ${0.2 + idx * 0.1})` : '#E2E8F0',
                                                opacity: idx < 8 ? 1 : 0.5,
                                            }}
                                        >
                                            {idx === 0 && (
                                                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-inverse-surface text-on-primary p-2 rounded text-[10px] hidden group-hover:block whitespace-nowrap">
                                                    Day 1: 140 pts
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                                    <span>Day 1</span>
                                    <span>Day 7 (Midpoint)</span>
                                    <span>Day 14</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="col-span-12 lg:col-span-4 space-y-6">
                            {/* Workload */}
                            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
                                <h3 className="font-headline-md text-primary mb-6">Workload</h3>
                                <div className="flex justify-center mb-6">
                                    <div className="relative w-48 h-48">
                                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                            <circle
                                                cx="18"
                                                cy="18"
                                                fill="transparent"
                                                r="15.915"
                                                stroke="#E2E8F0"
                                                strokeWidth="3"
                                            ></circle>
                                            <circle
                                                cx="18"
                                                cy="18"
                                                fill="transparent"
                                                r="15.915"
                                                stroke="#2563eb"
                                                strokeDasharray="45 100"
                                                strokeDashoffset="0"
                                                strokeWidth="3"
                                            ></circle>
                                            <circle
                                                cx="18"
                                                cy="18"
                                                fill="transparent"
                                                r="15.915"
                                                stroke="#64748B"
                                                strokeDasharray="25 100"
                                                strokeDashoffset="-45"
                                                strokeWidth="3"
                                            ></circle>
                                            <circle
                                                cx="18"
                                                cy="18"
                                                fill="transparent"
                                                r="15.915"
                                                stroke="#ba1a1a"
                                                strokeDasharray="30 100"
                                                strokeDashoffset="-70"
                                                strokeWidth="3"
                                            ></circle>
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                            <span className="text-headline-lg font-bold">142</span>
                                            <span className="text-[10px] text-on-surface-variant uppercase font-bold">
                                                Total Points
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-primary"></span>
                                            <span className="text-body-sm">Development</span>
                                        </div>
                                        <span className="font-semibold">45%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-tertiary"></span>
                                            <span className="text-body-sm">Design</span>
                                        </div>
                                        <span className="font-semibold">25%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-error"></span>
                                            <span className="text-body-sm">Bug Fixes</span>
                                        </div>
                                        <span className="font-semibold">30%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                                <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-low">
                                    <h3 className="font-headline-md text-primary">Recent Activity</h3>
                                </div>
                                <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
                                    {activityFeed.map((activity) => (
                                        <div key={activity.id} className="flex gap-4">
                                            <div className="mt-1">
                                                <div
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                                        activity.type === 'update'
                                                            ? 'bg-primary-fixed'
                                                            : activity.type === 'priority'
                                                              ? 'bg-error-container'
                                                              : activity.type === 'comment'
                                                                ? 'bg-secondary-container'
                                                                : 'bg-surface-container-highest'
                                                    }`}
                                                >
                                                    <span
                                                        className={`material-symbols-outlined text-sm ${
                                                            activity.type === 'update'
                                                                ? 'text-primary'
                                                                : activity.type === 'priority'
                                                                  ? 'text-error'
                                                                  : activity.type === 'comment'
                                                                    ? 'text-secondary'
                                                                    : 'text-on-surface-variant'
                                                        }`}
                                                    >
                                                        {activity.icon}
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-body-sm text-on-surface">
                                                    <span className="font-bold">{activity.user}</span>{' '}
                                                    {activity.type === 'update'
                                                        ? 'updated'
                                                        : activity.type === 'priority'
                                                          ? 'raised priority on'
                                                          : activity.type === 'comment'
                                                            ? 'commented on'
                                                            : 'completed'}{' '}
                                                    <span className="text-primary font-medium">{activity.ticket}</span>
                                                    {activity.status && (
                                                        <>
                                                            {' to '}
                                                            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                                                                {activity.status}
                                                            </span>
                                                        </>
                                                    )}
                                                    {activity.description && <> {activity.description}</>}
                                                    {activity.comment && (
                                                        <>
                                                            : &quot;
                                                            {activity.comment}
                                                            &quot;
                                                        </>
                                                    )}
                                                </p>
                                                <p className="text-[11px] text-on-surface-variant mt-1">
                                                    {activity.time}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full py-4 text-body-sm text-on-surface-variant font-semibold hover:bg-surface-container transition-colors border-t border-outline-variant">
                                    Load more activity
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* FAB */}
            <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    add
                </span>
            </button>
        </div>
    );
};

export default SprintDashboard;
