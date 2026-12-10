import type { FieldErrors, UseFormHandleSubmit, UseFormRegister, UseFormRegisterReturn } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { UpdateUserFormData } from '@/lib/constants/settings';

interface PersonalInfoCardProps {
    register: UseFormRegister<UpdateUserFormData>;
    errors: FieldErrors<UpdateUserFormData>;
    isSubmitting: boolean;
    handleSubmit: UseFormHandleSubmit<UpdateUserFormData>;
    onValid: (data: UpdateUserFormData) => Promise<void>;
}

interface TextFieldProps {
    label: string;
    type: string;
    placeholder: string;
    registration: UseFormRegisterReturn;
    error?: string;
}

const inputClassName =
    'w-full px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-low focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20';

const TextField = ({ label, type, placeholder, registration, error }: TextFieldProps): React.ReactElement => (
    <div>
        <label className="block text-label-md text-on-surface-variant mb-2">{label}</label>
        <input type={type} {...registration} className={inputClassName} placeholder={placeholder} />
        {error && <span className="text-error text-label-md mt-1 block">{error}</span>}
    </div>
);

const PersonalInfoCard = ({
    register,
    errors,
    isSubmitting,
    handleSubmit,
    onValid,
}: PersonalInfoCardProps): React.ReactElement => (
    <Card>
        <CardHeader>
            <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit(onValid)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <TextField
                        label="Full Name"
                        type="text"
                        placeholder="Enter full name"
                        registration={register('fullname')}
                        error={errors.fullname?.message}
                    />
                    <TextField
                        label="Username"
                        type="text"
                        placeholder="Enter username"
                        registration={register('username')}
                        error={errors.username?.message}
                    />
                </div>

                <TextField
                    label="Email Address"
                    type="email"
                    placeholder="Enter email"
                    registration={register('email')}
                    error={errors.email?.message}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-on-primary hover:bg-opacity-90"
                >
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
            </form>
        </CardContent>
    </Card>
);

export default PersonalInfoCard;
