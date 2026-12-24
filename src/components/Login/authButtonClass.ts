export const AUTH_BUTTON_BASE_CLASS = [
    'flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[7px] border-[1.5px] px-4',
    'font-semibold leading-none focus-visible:outline-2 focus-visible:outline-offset-[3px]',
    'focus-visible:outline-[var(--lp-cobalt,#1f4ed8)]',
].join(' ');

export const SIMPLE_AUTH_BUTTON_CLASS = [
    AUTH_BUTTON_BASE_CLASS,
    'min-h-12 border-[var(--lp-ink,#0f1e2b)] bg-[var(--lp-surface,#ffffff)] text-[15px] text-[var(--lp-ink,#0f1e2b)]',
    'shadow-[3px_3px_0_rgba(15,30,43,0.16)] transition-[transform,box-shadow,background-color] duration-[140ms] ease-out',
    'hover:-translate-x-px hover:-translate-y-px hover:bg-[#f6f9f7] hover:shadow-[4px_4px_0_rgba(15,30,43,0.24)]',
    'active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0_rgba(15,30,43,0.2)]',
].join(' ');

export const DEV_AUTH_BUTTON_CLASS = [
    AUTH_BUTTON_BASE_CLASS,
    'min-h-11 border-dashed border-[rgba(31,78,216,0.55)] bg-[rgba(31,78,216,0.06)] text-[14px]',
    'text-[var(--lp-cobalt-deep,#163ca9)] transition-colors duration-[140ms] hover:bg-[rgba(31,78,216,0.11)]',
].join(' ');
