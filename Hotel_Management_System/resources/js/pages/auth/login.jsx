import { Form, Head } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import PasskeyVerify from '@/components/passkey-verify';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

export default function Login({ status = '', canResetPassword = true }) {
    return (
        <>
            <Head title="Log in" />

            {status && (
                <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-center text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                    {status}
                </div>
            )}

            <PasskeyVerify />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-5">
                            <div className="grid gap-2">
                                <Label
                                    htmlFor="email"
                                    className="text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                >
                                    Email address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="guest@grandstay.com"
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label
                                        htmlFor="password"
                                        className="text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                    >
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-xs font-medium text-[#B5893D] no-underline hover:underline dark:text-[#D4AD63]"
                                            tabIndex={5}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-2.5 pt-0.5">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-stone-300 data-[state=checked]:border-[#B5893D] data-[state=checked]:bg-[#B5893D] dark:border-stone-700 dark:data-[state=checked]:border-[#D4AD63] dark:data-[state=checked]:bg-[#D4AD63]"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="text-sm font-normal text-stone-600 dark:text-stone-300"
                                >
                                    Keep me signed in on this device
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 h-11 w-full rounded-full bg-stone-900 text-sm font-medium tracking-wide text-stone-50 shadow-sm transition hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#e0bb73]"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing ? (
                                    <Spinner />
                                ) : (
                                    <ArrowRight className="h-4 w-4" />
                                )}
                                Sign in to GrandStay
                            </Button>
                        </div>

                        <div className="border-t border-stone-200/80 pt-5 text-center text-sm text-stone-600 dark:border-stone-800/80 dark:text-stone-400">
                            New to GrandStay?{' '}
                            <TextLink
                                href={register()}
                                tabIndex={6}
                                className="font-medium text-[#B5893D] no-underline hover:underline dark:text-[#D4AD63]"
                            >
                                Create guest account
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}
Login.layout = {
    title: 'Welcome Back',
    description: 'Sign in to manage your GrandStay reservations and perks',
};
