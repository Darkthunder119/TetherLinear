export const getAvatarSrc = (photoURL?: string | null, userAvatar?: string): string | undefined =>
    photoURL || userAvatar || undefined;

export const getDisplayName = (displayName?: string | null): string => displayName || 'User';

export const getInitial = (displayName?: string | null): string => displayName?.charAt(0).toUpperCase() || 'U';
