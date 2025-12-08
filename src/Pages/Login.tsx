import { FC } from 'react';

import Logo from '@/components/Decoration/Logo';
import Splash from '@/components/Decoration/Splash';
import GithubLogin from '@/components/Login/GithubLogin';
import GoogleLogin from '@/components/Login/GoogleLogin';
import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs';

const Login: FC = () => (
        <div className="min-h-screen bg-white relative overflow-hidden z-0 flex items-center justify-center">
            <div className="max-w-6xl mx-auto w-full">
                {/* Mobile branding (visible on small screens) */}
                <div className="lg:hidden w-full flex items-center justify-center py-12">
                    <div className="text-center">
                        <Logo className="text-5xl" />
                        <p className="mt-2 text-lg text-zinc-600">Welcome back!</p>
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    {/* Left: Branding / Intro (desktop) */}
                    <div className="hidden lg:flex w-1/2 items-center pl-24">
                        <div>
                            <Logo className="text-7xl" />
                            <p className="mt-4 text-2xl text-zinc-600">Welcome back!</p>
                        </div>
                    </div>

                    {/* Right/Main: Social Tabs only (no email/password form) */}
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                        <div className="w-full max-w-md">
                            <div className="bg-white rounded-xl p-8 shadow-md relative z-10">
                                <h2 className="text-2xl font-semibold text-zinc-800 mb-2">Sign in</h2>
                                <p className="text-sm text-zinc-500 mb-6">Use your account to continue</p>

                                {/* Mobile: show both options stacked (no TabsList) */}
                                <div className="lg:hidden space-y-4">
                                    <GoogleLogin />
                                    <GithubLogin />
                                </div>

                                {/* Desktop: tabs with inline content */}
                                <div className="hidden lg:block">
                                    <Tabs defaultValue="google">
                                        <TabsList>
                                            <TabsTrigger
                                                value="google"
                                                className="lg:min-w-[150px] justify-center px-3 py-2 rounded-md"
                                            >
                                                Continue with Google
                                            </TabsTrigger>
                                            <TabsTrigger
                                                value="github"
                                                className="lg:min-w-[150px] justify-center px-3 py-2 rounded-md"
                                            >
                                                Continue with GitHub
                                            </TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="google" className="mt-4">
                                            <GoogleLogin />
                                        </TabsContent>
                                        <TabsContent value="github" className="mt-4">
                                            <GithubLogin />
                                        </TabsContent>
                                    </Tabs>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative right-side blue blob (placed behind content so it doesn't cover the card) */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-2/5 hidden lg:block z-0">
                    <Splash />
                </div>
            </div>
        </div>
    );

export default Login;
