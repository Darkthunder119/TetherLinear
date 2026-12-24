import { FC } from 'react';

import TetherMark from '@/components/Landing/TetherMark';

const Footer: FC = () => (
    <footer className="border-t border-[var(--lp-line,rgba(15,30,43,0.16))] bg-[var(--lp-paper,#eef2ef)]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
            <div className="flex items-center gap-2.5">
                <TetherMark className="h-6 w-6" />
                <span className="text-[15px] font-bold tracking-[-0.02em] text-[var(--lp-ink,#0f1e2b)]">tether</span>
                <span className="hidden text-[13px] text-[var(--lp-ink-faint,#5b6d7a)] sm:inline">
                    Tickets, in their place.
                </span>
            </div>

            <div className="flex items-center gap-5">
                <a
                    href="#top"
                    className="rounded text-[13px] font-medium text-[var(--lp-ink-soft,#4a5c6b)] transition-colors hover:text-[var(--lp-ink,#0f1e2b)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lp-cobalt,#1f4ed8)]"
                >
                    Back to top
                </a>
                <span className="font-mono text-[11px] text-[var(--lp-ink-faint,#5b6d7a)]">© 2026 Tether</span>
            </div>
        </div>
    </footer>
);

export default Footer;
