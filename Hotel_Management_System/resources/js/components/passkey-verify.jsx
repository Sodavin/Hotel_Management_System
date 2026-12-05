import { router } from '@inertiajs/react';
import { usePasskeyVerify } from '@laravel/passkeys/react';
import { KeyRound } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';
export default function PasskeyVerify({
    routes = undefined,
    label = undefined,
    loadingLabel = undefined,
    separator = undefined,
} = {}) {
    const { verify, isLoading, error, isSupported } = usePasskeyVerify({
        ...(routes && {
            routes: {
                options: routes.options.url,
                submit: routes.submit.url,
            },
        }),
        onSuccess: (response) => {
            router.visit(response.redirect ?? '/dashboard');
        },
    });
    if (!isSupported) {
        return null;
    }
    return (
        <>
            <div className="grid gap-2">
                <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full rounded-full border-stone-300 bg-transparent text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-100 dark:hover:bg-stone-800/70"
                    onClick={verify}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Spinner />
                    ) : (
                        <KeyRound className="h-4 w-4 text-[#B5893D] dark:text-[#D4AD63]" />
                    )}
                    {isLoading
                        ? (loadingLabel ?? 'Authenticating...')
                        : (label ?? 'Sign in with a passkey')}
                </Button>
                {error && (
                    <InputError message={error} className="text-center" />
                )}
            </div>

            <div className="my-5 flex items-center gap-3">
                <Separator className="flex-1 bg-stone-200 dark:bg-stone-800" />
                <span className="shrink-0 text-[11px] font-medium tracking-[0.16em] text-stone-500 uppercase dark:text-stone-400">
                    {separator ?? 'Or continue with email'}
                </span>
                <Separator className="flex-1 bg-stone-200 dark:bg-stone-800" />
            </div>
        </>
    );
}
