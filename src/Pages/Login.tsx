import { FC } from 'react';

import GithubLogin from '@/components/Login/GithubLogin';
import GoogleLogin from '@/components/Login/GoogleLogin';
import { Button } from '@/components/ui/button';

const Login: FC = () => (
    <div className="min-h-screen bg-surface text-on-surface">
        {/* Fixed Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
            <div className="max-w-[1440px] mx-auto flex justify-between items-center h-16 px-8">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-white" style={{ fontSize: '20px' }}>
                            dataset
                        </span>
                    </div>
                    <span className="font-headline-md text-headline-md text-primary tracking-tight">Tether</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <a className="text-on-surface-variant hover:text-primary font-label-md transition-colors" href="#">
                        Solutions
                    </a>
                    <a
                        className="text-on-surface-variant hover:text-primary font-label-md transition-colors"
                        href="#pricing"
                    >
                        Pricing
                    </a>
                    <a
                        className="text-on-surface-variant hover:text-primary font-label-md transition-colors relative"
                        href="#"
                    >
                        Enterprise
                        <span className="absolute -top-2 left-full ml-1 text-xs text-primary whitespace-nowrap">
                            coming soon
                        </span>
                    </a>
                </nav>

                {/* CTA Button */}
                <Button className="bg-primary text-on-primary hover:bg-opacity-90 rounded-full px-6 cursor-pointer">
                    Get Started
                </Button>
            </div>
        </header>

        {/* Main Content */}
        <main className="pt-32 pb-24 overflow-hidden relative">
            {/* Hero Section */}
            <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                {/* Left: Marketing Content */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <span className="inline-flex items-center px-3 py-1 bg-primary-fixed text-on-primary-fixed font-label-md rounded-full">
                            New Release v2.4
                        </span>
                        <h1 className="font-headline-xl text-headline-xl text-on-surface max-w-xl">
                            Streamline your workflow with <span className="text-primary">Tether</span>
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                            The centralized platform for high-velocity teams to manage, track, and resolve tickets with
                            unparalleled efficiency.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-12">
                        <div>
                            <div className="font-headline-md text-headline-md text-primary">99.9%</div>
                            <div className="font-label-md text-on-surface-variant">Uptime SLA</div>
                        </div>
                        <div>
                            <div className="font-headline-md text-headline-md text-primary">2.4k+</div>
                            <div className="font-label-md text-on-surface-variant">Active Teams</div>
                        </div>
                    </div>
                </div>

                {/* Right: Login Form Card */}
                <div className="relative">
                    <div className="absolute -inset-4 bg-primary-container/10 blur-3xl rounded-full"></div>
                    <div className="relative bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl p-10 max-w-md mx-auto">
                        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Welcome back</h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mb-8">
                            Access your sprint dashboard and ticket backlog.
                        </p>

                        <form className="space-y-6">
                            {/* Google Login */}
                            <GoogleLogin simple={true} />
                            {/* GitHub Login */}
                            <GithubLogin simple={true} />
                        </form>
                    </div>
                </div>
            </div>
        </main>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-surface-container-low">
            <div className="max-w-[1440px] mx-auto px-8">
                <div className="text-center mb-16">
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Choose the plan that fits your team&apos;s velocity.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Standard Monthly */}
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col h-full hover:shadow-lg hover:border-primary transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="font-headline-md text-headline-md text-on-surface">Standard Monthly</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">For flexible teams</p>
                            </div>
                            <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">calendar_month</span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <span className="text-4xl font-bold text-on-surface">$2</span>
                            <span className="text-on-surface-variant font-label-md">/user per month</span>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Unlimited Kanban Boards
                            </li>
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Slack Integration
                            </li>
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                GitHub Integration
                            </li>
                        </ul>

                        <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary/5 cursor-pointer"
                        >
                            Select Monthly
                        </Button>
                    </div>

                    {/* Standard Annual (Best Value) */}
                    <div className="bg-surface-container-lowest border-2 border-primary/20 rounded-xl p-8 flex flex-col h-full relative overflow-hidden hover:shadow-lg transition-all">
                        <div className="absolute top-0 right-0 bg-primary text-on-primary text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                            Best Value
                        </div>

                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="font-headline-md text-headline-md text-on-surface">Standard Annual</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">
                                    For growing organizations
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">auto_graph</span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-on-surface">$20</span>
                                <span className="text-on-surface-variant font-label-md">/user per year</span>
                            </div>
                            <div className="text-primary font-label-md mt-1">Save 16% ($4 discount)</div>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Unlimited Kanban Boards
                            </li>
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Slack Integration
                            </li>
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                GitHub Integration
                            </li>
                        </ul>

                        <Button className="w-full bg-primary text-on-primary hover:bg-opacity-95 shadow-md cursor-pointer">
                            Select Annual
                        </Button>
                    </div>

                    {/* Premium Annual */}
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col h-full hover:shadow-lg hover:border-primary transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="font-headline-md text-headline-md text-on-surface">Premium Annual</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">
                                    For enterprise scale
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">rocket_launch</span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <span className="text-4xl font-bold text-on-surface">$50</span>
                            <span className="text-on-surface-variant font-label-md">/user per year</span>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Everything in Standard
                            </li>
                            <li className="flex items-center gap-3 text-body-sm">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>
                                    check_circle
                                </span>
                                Advanced Analytics
                            </li>
                        </ul>

                        <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary/5 cursor-pointer"
                        >
                            Select Premium
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-surface py-24 border-t border-outline-variant">
            <div className="max-w-[1440px] mx-auto px-8">
                <nav className="flex flex-wrap justify-center gap-8">
                    <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                        About Us
                    </a>
                    <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                        Terms of Service
                    </a>
                    <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                        Privacy Policy
                    </a>
                </nav>
            </div>
        </footer>
    </div>
);

export default Login;
