import { FC } from 'react';

import Footer from '@/components/Footer/Footer';
import DevLogin from '@/components/Login/DevLogin';
import GithubLogin from '@/components/Login/GithubLogin';
import GoogleLogin from '@/components/Login/GoogleLogin';
import Pricing from '@/components/Pricing/Pricing';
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
                    <span className="font-headline-md text-headline-md text-primary tracking-tight">tether</span>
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
                        <span className="absolute -top-1 left-full ml-1 text-[9px] text-primary whitespace-nowrap">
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
                            {/* Local Dev Dummy Login */}
                            {import.meta.env.DEV && <DevLogin />}
                        </form>
                    </div>
                </div>
            </div>
        </main>

        <Pricing />

        <Footer />
    </div>
);

export default Login;
