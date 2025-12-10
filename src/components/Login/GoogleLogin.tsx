import { FC } from 'react';

import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import auth from '@/lib/firebase';
import { useAuth } from '@/lib/helpers/useAuth';

import GoogleIcon from '../Decoration/GoogleIcon';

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
                        <div className="flex items-center gap-2 cursor-pointer">
                            <GoogleIcon />
                            <span>Sign in with Google</span>
                        </div>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default GoogleLogin;
