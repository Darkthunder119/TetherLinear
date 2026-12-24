import { FC } from 'react';

import { GripVertical } from 'lucide-react';

// TODO: Re-enable pricing once we have more features fleshed out.
// import Pricing from '@/components/Pricing/Pricing';
import Footer from '@/components/Footer/Footer';
import LandingBoard from '@/components/Landing/LandingBoard';
import TetherMark from '@/components/Landing/TetherMark';
import DevLogin from '@/components/Login/DevLogin';
import GithubLogin from '@/components/Login/GithubLogin';
import GoogleLogin from '@/components/Login/GoogleLogin';
import { BOARD_LANES, type LaneAccent } from '@/lib/constants/board';

import './landing.css';

const TICKET_COUNT = BOARD_LANES.reduce((total, lane) => total + lane.cards.length, 0);

const FLOW_STEPS: Array<{ lane: string; accent: LaneAccent; body: string }> = [
    {
        lane: 'To do',
        accent: 'slate',
        body: 'New work waits here. Every card already shows its key, priority, tags, and owner.',
    },
    {
        lane: 'In progress',
        accent: 'blue',
        body: 'Drag a ticket into this lane when work starts, then drop it anywhere in the stack to reorder.',
    },
    {
        lane: 'In review',
        accent: 'amber',
        body: 'Keep an eye on what is waiting. Collapse any lane to a slim tab when you need less noise.',
    },
    {
        lane: 'Done',
        accent: 'green',
        body: 'Finished work stays on the same board, so the state of the sprint never lives in two places.',
    },
];

const Login: FC = () => (
    <div className="landing min-h-screen">
        <header className="landing-header">
            <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
                <a href="#top" className="flex items-center gap-2.5 rounded-md" aria-label="Tether, back to top">
                    <TetherMark className="h-8 w-8" />
                    <span className="text-[19px] font-bold tracking-[-0.03em] text-[var(--lp-ink)]">tether</span>
                </a>

                <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
                    <a className="landing-nav-link hidden sm:inline-flex" href="#board">
                        Board
                    </a>
                    <a className="landing-nav-link hidden md:inline-flex" href="#flow">
                        How it moves
                    </a>
                    <a className="landing-header-cta" href="#signin">
                        Sign in
                    </a>
                </nav>
            </div>
        </header>

        <main id="top">
            <section className="landing-hero">
                <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-20">
                    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-16">
                        <div>
                            <h1 className="landing-display text-[clamp(4.25rem,10vw,8.5rem)] leading-[0.88] text-[var(--lp-ink)]">
                                Every ticket,
                                <br />
                                in its place.
                            </h1>
                            <p className="mt-7 max-w-[46ch] text-[17px] leading-[1.65] text-[var(--lp-ink-soft)] sm:text-[18px]">
                                Tether is a sprint board for software teams. Drag tickets across lanes as work moves,
                                keep priorities and owners on every card, and see the whole sprint at a glance.
                            </p>
                        </div>

                        <div id="signin" className="scroll-mt-24 lg:justify-self-end">
                            <div className="auth-ticket mx-auto lg:mx-0">
                                <div className="auth-ticket-head">
                                    <span>Sprint 24 pass</span>
                                    <span>No. 0024</span>
                                </div>
                                <div className="px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                                    <h2 className="landing-display text-[2.5rem] leading-[0.94] text-[var(--lp-ink)]">
                                        Welcome to the board.
                                    </h2>
                                    <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[var(--lp-ink-soft)]">
                                        Sign in with Google or GitHub to open Sprint 24 and pick up where your team left
                                        off.
                                    </p>

                                    <div className="mt-5 space-y-3">
                                        <GoogleLogin simple={true} />
                                        <GithubLogin simple={true} />
                                        {import.meta.env.DEV && <DevLogin />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="board" className="mt-16 scroll-mt-24 lg:mt-20">
                        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                            <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--lp-ink)]">
                                Sprint 24
                            </h2>
                            <span className="rounded-full border border-[var(--lp-line)] bg-white/70 px-2.5 py-0.5 font-mono text-[11px] leading-4 text-[var(--lp-ink-soft)]">
                                {TICKET_COUNT} tickets
                            </span>
                            <span className="flex w-full items-center gap-1.5 text-[12px] text-[var(--lp-ink-faint)] sm:ml-auto sm:w-auto">
                                <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
                                Drag a ticket between lanes to try it.
                            </span>
                        </div>

                        <LandingBoard />
                    </div>
                </div>
            </section>

            <section id="flow" className="scroll-mt-20 border-y-[1.5px] border-[var(--lp-ink)] bg-[var(--lp-surface)]">
                <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-20">
                    <div>
                        <h2 className="landing-display text-[clamp(2.75rem,4.8vw,4.75rem)] leading-[0.9] text-[var(--lp-ink)]">
                            From idea to done,
                            <br />
                            in plain view.
                        </h2>
                        <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-[var(--lp-ink-soft)]">
                            Each lane is a stage in the work. Tickets carry their own key, priority, tags, and owner, so
                            the board answers most questions before anyone has to ask.
                        </p>

                        <div className="mt-10">
                            <div className="landing-specimen" aria-label="Example ticket TT-108">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="flex items-center gap-2 text-[12px] font-medium text-[var(--lp-ink-soft)]">
                                        <span className="landing-dot landing-dot-amber" aria-hidden="true" />
                                        High priority
                                    </span>
                                    <span className="font-mono text-[11px] font-medium text-[var(--lp-ink-faint)]">
                                        TT-108
                                    </span>
                                </div>

                                <p className="mt-4 text-[20px] font-semibold leading-snug tracking-[-0.01em] text-[var(--lp-ink)]">
                                    Persist board columns to GraphQL
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="landing-chip landing-chip-slate">Backend</span>
                                    <span className="landing-chip landing-chip-blue">Feature</span>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-dashed border-[var(--lp-line)] pt-4">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--lp-cobalt)] text-[10px] font-semibold text-white">
                                            AC
                                        </span>
                                        <span className="text-[13px] font-medium text-[var(--lp-ink)]">Alex Chen</span>
                                    </div>
                                    <span className="font-mono text-[11px] text-[var(--lp-ink-faint)]">Sprint 24</span>
                                </div>
                            </div>
                            <p className="mt-5 text-[12px] text-[var(--lp-ink-faint)]">
                                One ticket from the board, up close.
                            </p>
                        </div>
                    </div>

                    <ol className="landing-route">
                        {FLOW_STEPS.map((step, index) => (
                            <li key={step.lane} className="landing-route-step">
                                <div className="landing-route-rail" aria-hidden="true">
                                    <span className={`landing-dot landing-dot-${step.accent}`} />
                                    {index < FLOW_STEPS.length - 1 && <span className="landing-route-line" />}
                                </div>
                                <div className="landing-route-copy">
                                    <h3 className="landing-display text-[2rem] leading-none text-[var(--lp-ink)]">
                                        {step.lane}
                                    </h3>
                                    <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--lp-ink-soft)]">
                                        {step.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="landing-cta">
                <div className="mx-auto grid max-w-[1320px] items-end gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                    <h2 className="landing-display text-[clamp(3.25rem,7vw,6.25rem)] leading-[0.88] text-[var(--lp-paper)]">
                        Put your sprint
                        <br />
                        on the line.
                    </h2>
                    <div className="lg:pb-1.5">
                        <p className="max-w-[36ch] text-[16px] leading-[1.6] text-white/70">
                            Sign in with Google or GitHub and your team&apos;s board is one click away.
                        </p>
                        <a href="#signin" className="landing-cta-btn mt-6">
                            Sign in to your board
                        </a>
                    </div>
                </div>
            </section>

            {/* TODO: Re-enable pricing once we have more features fleshed out. */}
            {/* <Pricing /> */}
        </main>

        <Footer />
    </div>
);

export default Login;
