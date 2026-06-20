import { FC } from 'react';

import { Button } from '@/components/ui/button';

const Pricing: FC = () => (
    <section id="pricing" className="py-24 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-8">
            <div className="text-center mb-16">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">Simple, Transparent Pricing</h2>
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
                            <p className="font-body-sm text-body-sm text-on-surface-variant">For enterprise scale</p>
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
);

export default Pricing;
