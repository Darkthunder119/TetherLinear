import { FC } from 'react';

import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import auth from '@/lib/firebase';
import { useAuth } from '@/lib/helpers/useAuth';

const GoogleLogin: FC = () => {
    const { signIn } = useAuth();
    const navigate = useNavigate();

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Google</CardTitle>
                    <CardDescription>Use your Google Account to Login</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        variant="outline"
                        className="bg-gray-50"
                        onClick={async () => {
                            await signIn(auth, 'GOOGLE');
                            navigate('/dashboard');
                        }}
                    >
                        Login with Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default GoogleLogin;
