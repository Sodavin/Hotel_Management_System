import AuthLayoutTemplate from '@/layouts/auth/auth-split-layout';
export default function AuthLayout({ title = '', description = '', children }) {
    return (
        <AuthLayoutTemplate title={title} description={description}>
            {children}
        </AuthLayoutTemplate>
    );
}
