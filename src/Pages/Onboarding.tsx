import { FC, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import Sidebar from '@/components/Sidebar/Sidebar';
import TopBar from '@/components/TopBar/TopBar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const onboardingSchema = z.object({
    organizationName: z.string().min(1, 'Organization name is required').max(100),
    industry: z.string().min(1, 'Industry is required'),
    projectName: z.string().min(1, 'Project name is required').max(100),
    projectDescription: z.string().min(1, 'Project description is required').max(500),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

const Onboarding: FC = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<OnboardingFormData>({
        resolver: zodResolver(onboardingSchema),
    });

    const onSubmit = async (data: OnboardingFormData) => {
        setIsSubmitting(true);

        try {
            // TODO: Call API to create workspace with organization and project
            console.log('Onboarding data:', data);
            // Navigate to dashboard after successful creation
            navigate('/dashboard');
        } catch (error) {
            console.error('Onboarding failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <Sidebar />
            <TopBar title="Setup Your Workspace" />
            <main className="ml-0 md:ml-64 min-h-screen pt-24 px-6 md:px-8">
                <div className="max-w-6xl mx-auto flex flex-col items-center">
                    {/* Title Section */}
                    <div className="mb-12">
                        <h1 className="font-headline-xl text-headline-xl text-on-surface mb-4">Setup Your Workspace</h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant">
                            Configure your foundation for efficient ticket management and team collaboration
                        </p>
                    </div>

                    {/* Onboarding Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 w-[600px]">
                        {/* Organization Setup */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                        <span
                                            className="material-symbols-outlined text-white"
                                            style={{ fontSize: '18px' }}
                                        >
                                            corporate_fare
                                        </span>
                                    </div>
                                    <CardTitle>Organization Setup</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="block text-label-md text-on-surface-variant mb-2">
                                        Organization Name
                                    </label>
                                    <input
                                        type="text"
                                        {...register('organizationName')}
                                        placeholder="Enter your organization name"
                                        className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                    />
                                    {errors.organizationName && (
                                        <span className="text-error text-label-md mt-1 block">
                                            {errors.organizationName.message}
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-label-md text-on-surface-variant mb-2">Industry</label>
                                    <select
                                        {...register('industry')}
                                        className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                    >
                                        <option value="">Select an industry</option>
                                        <option value="technology">Technology</option>
                                        <option value="fintech">Fintech</option>
                                        <option value="healthcare">Healthcare</option>
                                        <option value="creative">Creative Agency</option>
                                    </select>
                                    {errors.industry && (
                                        <span className="text-error text-label-md mt-1 block">
                                            {errors.industry.message}
                                        </span>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* First Project */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                        <span
                                            className="material-symbols-outlined text-white"
                                            style={{ fontSize: '18px' }}
                                        >
                                            rocket_launch
                                        </span>
                                    </div>
                                    <CardTitle>First Project</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="block text-label-md text-on-surface-variant mb-2">
                                        Project Name
                                    </label>
                                    <input
                                        type="text"
                                        {...register('projectName')}
                                        placeholder="Enter your project name"
                                        className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                                    />
                                    {errors.projectName && (
                                        <span className="text-error text-label-md mt-1 block">
                                            {errors.projectName.message}
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-label-md text-on-surface-variant mb-2">
                                        Brief Description
                                    </label>
                                    <textarea
                                        {...register('projectDescription')}
                                        placeholder="Describe your project"
                                        rows={4}
                                        className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
                                    />
                                    {errors.projectDescription && (
                                        <span className="text-error text-label-md mt-1 block">
                                            {errors.projectDescription.message}
                                        </span>
                                    )}
                                </div>

                                <p className="text-label-md text-on-surface-variant">
                                    💡 Settings can be modified later in workspace preferences
                                </p>
                            </CardContent>
                        </Card>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-primary text-on-primary hover:bg-opacity-90 py-3 flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? 'Creating Workspace...' : 'Create Workspace'}
                            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                                arrow_forward
                            </span>
                        </Button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Onboarding;
