import type { Tag as TagModel, TagTone } from '@/lib/constants/board';
import { cn } from '@/lib/utils';

const TAG_TONES: Record<TagTone, { chip: string; dot: string }> = {
    blue: {
        chip: 'border-primary/25 bg-primary/10 text-primary',
        dot: 'bg-primary',
    },
    green: {
        chip: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        dot: 'bg-emerald-500',
    },
    amber: {
        chip: 'border-amber-200 bg-amber-50 text-amber-700',
        dot: 'bg-amber-500',
    },
    red: {
        chip: 'border-red-200 bg-red-50 text-red-700',
        dot: 'bg-red-500',
    },
    violet: {
        chip: 'border-violet-200 bg-violet-50 text-violet-700',
        dot: 'bg-violet-500',
    },
    slate: {
        chip: 'border-outline-variant bg-surface-container text-on-surface-variant',
        dot: 'bg-outline',
    },
};

interface TagProps {
    tag: TagModel;
}

const Tag = ({ tag }: TagProps) => {
    const tone = TAG_TONES[tag.tone];

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4',
                tone.chip,
            )}
        >
            <span className={cn('h-1.5 w-1.5 rounded-full', tone.dot)} aria-hidden="true" />
            {tag.label}
        </span>
    );
};

export default Tag;
