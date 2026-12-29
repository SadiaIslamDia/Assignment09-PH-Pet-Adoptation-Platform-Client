import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Register() {
  useDocumentTitle('Register');
  const { registerUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/';

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch('password');

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await registerUser(data.name.trim(), data.email.trim(), data.photoURL.trim(), data.password);
      toast.success('Account created successfully');
      navigate(from, { replace: true });
    } catch (error) {
      const message =
        error?.code === 'auth/email-already-in-use'
          ? 'An account with this email already exists. Please login instead.'
          : error?.code === 'auth/invalid-email'
            ? 'Please enter a valid email address.'
            : 'Could not create account. Please try again.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
            Create an Account
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Join HappyTails to adopt or list pets
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="reg-name"
              className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              {...register('name', { required: 'Name is required' })}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              placeholder="Sadia Islam"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-photo"
              className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              Photo URL
            </label>
            <input
              id="reg-photo"
              type="url"
              {...register('photoURL', { required: 'Photo URL is required' })}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              placeholder="https://i.ibb.co/..."
            />
            {errors.photoURL && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.photoURL.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
                validate: {
                  hasUpper: (val) =>
                    /[A-Z]/.test(val) || 'Password needs at least one uppercase letter',
                  hasLower: (val) =>
                    /[a-z]/.test(val) || 'Password needs at least one lowercase letter',
                },
              })}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              placeholder="At least 6 characters"
            />
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Use at least 6 characters, including 1 uppercase and 1 lowercase letter.
            </p>
            {errors.password && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-confirm"
              className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              autoComplete="new-password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (val) => val === passwordValue || 'Passwords do not match',
              })}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              placeholder="Re-enter your password"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" />
            {submitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
          Already have an account?{' '}
          <Link
            to="/login"
            state={location.state}
            className="font-semibold text-teal-600 hover:underline dark:text-teal-400"
          >
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
}
