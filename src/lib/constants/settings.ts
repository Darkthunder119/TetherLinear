import { z } from 'zod';

export const updateUserSchema = z.object({
    fullname: z.string().min(1, 'Full name is required').max(100, 'Full name must be 100 characters or less'),
    email: z.string().email('Invalid email address'),
    username: z.string().min(1, 'Username is required').max(50, 'Username must be 50 characters or less'),
});

export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
