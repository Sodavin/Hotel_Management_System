import { Form, Head } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register({ passwordRules = undefined }) {
    return (
        <>
            <Head title="Create Account" />
            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label
                                    htmlFor="name"
                                    className="text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                >
                                    Full name
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Sokha Chan"
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError
                                    message={errors.name}
                                    className="mt-1"
                                />
                            </div>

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
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="guest@grandstay.com"
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="password"
                                    className="text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                >
                                    Password
                                </Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Create a secure password"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-xs font-medium tracking-[0.12em] text-stone-600 uppercase dark:text-stone-300"
                                >
                                    Confirm password
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Repeat your password"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl border-stone-200 bg-[#FAF8F5]/70 px-3.5 text-stone-900 placeholder:text-stone-400 focus-visible:border-[#B5893D] focus-visible:ring-[#B5893D]/25 dark:border-stone-800 dark:bg-[#11100E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus-visible:border-[#D4AD63] dark:focus-visible:ring-[#D4AD63]/25"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 h-11 w-full rounded-full bg-stone-900 text-sm font-medium tracking-wide text-stone-50 shadow-sm transition hover:bg-stone-800 dark:bg-[#D4AD63] dark:text-stone-950 dark:hover:bg-[#e0bb73]"
                                tabIndex={5}
                                disabled={processing}
                                data-test="register-user-button"
                            >
                                {processing ? (
                                    <Spinner />
                                ) : (
                                    <ArrowRight className="h-4 w-4" />
                                )}
                                Create guest account
                            </Button>
                        </div>

                        <p className="text-center text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                            Complimentary membership with instant booking
                            confirmations and member rates.
                        </p>

                        <div className="border-t border-stone-200/80 pt-5 text-center text-sm text-stone-600 dark:border-stone-800/80 dark:text-stone-400">
                            Already have a GrandStay account?{' '}
                            <TextLink
                                href={login()}
                                tabIndex={6}
                                className="font-medium text-[#B5893D] no-underline hover:underline dark:text-[#D4AD63]"
                            >
                                Sign in
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}
Register.layout = {
    title: 'Join GrandStay',
    description:
        'Create your guest profile for instant booking and 24/7 concierge access',
};
