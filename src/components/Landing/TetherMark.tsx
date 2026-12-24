interface TetherMarkProps {
    className?: string;
}

const TetherMark = ({ className }: TetherMarkProps) => (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="7" fill="var(--lp-cobalt, #1f4ed8)" />
        <rect x="6.5" y="10" width="19" height="12" rx="2.5" fill="#ffffff" />
        <circle cx="6.5" cy="16" r="2" fill="var(--lp-cobalt, #1f4ed8)" />
        <circle cx="25.5" cy="16" r="2" fill="var(--lp-cobalt, #1f4ed8)" />
        <line
            x1="20.5"
            y1="11.6"
            x2="20.5"
            y2="20.4"
            stroke="var(--lp-cobalt, #1f4ed8)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="1.4 2"
        />
    </svg>
);

export default TetherMark;
