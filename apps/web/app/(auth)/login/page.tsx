'use client';

import TopNavbar from '@/components/topnavbar';
import { Mail, Lock, Eye, EyeOff, Zap, BarChart3, Lightbulb } from 'lucide-react';
import {FcGoogle} from 'react-icons/fc'
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/lib/schema/loginSchema';
import { api } from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await api.post('/auth/login', data);
      console.log('Login successful:', response.data);
      // Redirect to dashboard or home
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.error || 'Login failed. Please try again.';
      setApiError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
   <TopNavbar/>

      <div className="grid grid-cols-2 gap-16 max-w-7xl mx-auto px-8 py-8">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-2">
          {/* Heading */}
          <div>
            <h1 className="text-5xl font-bold mb-5 leading-tight" style={{ color: 'var(--color-text)' }}>
              Welcome back!
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
              Sign in to continue your learning journey and achieve your goals.
            </p>
          </div>

          {/* Brain Mascot */}
          <div className="flex justify-center h-80">
            <Image
              src="/login.png"
              alt="Brain mascot"
              width={500}
              height={500}
              className="object-contain"
            />
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-5 rounded-xl border" style={{ backgroundColor: 'var(--color-surface)', borderColor: '#E5E7EB' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100">
                  <Zap size={20} style={{ color: 'var(--color-primary)' }} />
                </div>
              </div>
              <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text)' }}>
                Personalized Learning
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Courses tailored to your goals and pace.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-5 rounded-xl border" style={{ backgroundColor: 'var(--color-surface)', borderColor: '#E5E7EB' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-100">
                  <BarChart3 size={20} color="#16A34A" />
                </div>
              </div>
              <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text)' }}>
                Track Progress
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Monitor your growth and stay motivated.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-5 rounded-xl border" style={{ backgroundColor: 'var(--color-surface)', borderColor: '#E5E7EB' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-orange-100">
                  <Lightbulb size={20} color="#EA580C" />
                </div>
              </div>
              <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text)' }}>
                Smart Insights
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                AI-powered analysis to help you improve.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div>
          <div className="p-10 rounded-2xl shadow-sm" style={{ backgroundColor: 'var(--color-surface)' }}>
            <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
              Sign in to FocusBee
            </h2>
            <p className="text-sm mb-8" style={{ color: 'var(--color-muted)' }}>
              Enter your credentials to access your account
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Email Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                  Email
                </label>
                <div className="relative flex items-center">
                  <Mail size={18} className="absolute left-3" style={{ color: 'var(--color-muted)' }} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 text-sm border rounded-lg outline-none focus:border-blue-500 transition-colors"
                    style={{ borderColor: errors.email ? '#DC2626' : '#E5E7EB' }}
                    {...register('email')}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Password Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock size={18} className="absolute left-3" style={{ color: 'var(--color-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 text-sm border rounded-lg outline-none focus:border-blue-500 transition-colors"
                    style={{ borderColor: errors.password ? '#DC2626' : '#E5E7EB' }}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 flex items-center justify-center"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* Forgot Password */}
              <div className="text-right mb-8">
                <a href="/forgotpassword" className="text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
                  Forgot password?
                </a>
              </div>

              {/* Error Message */}
              {apiError && (
                <div className="mb-6 p-3 rounded-lg" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                  <p className="text-sm font-medium">{apiError}</p>
                </div>
              )}

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 text-base font-semibold text-white rounded-lg mb-6 transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                {isLoading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px" style={{ backgroundColor: '#E5E7EB' }} />
              <span className="text-sm" style={{ color: 'var(--color-muted)' }}>or continue with</span>
              <div className="flex-1 h-px" style={{ backgroundColor: '#E5E7EB' }} />
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { name: 'Google', icon:<FcGoogle size={18} /> },
                { name: 'Apple', emoji: '🍎' },
                { name: 'Microsoft', emoji: '⊞' }
              ].map((provider) => (
                <button
                  key={provider.name}
                  className="py-3 px-4 text-sm font-medium border rounded-lg transition-colors hover:bg-gray-50 flex items-center justify-center gap-1.5"
                  style={{ borderColor: '#E5E7EB', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }}
                >
                  <span className="text-base">{provider.icon}</span>
                  {provider.name}
                </button>
              ))}
            </div>

            {/* Sign Up Link */}
            <div className="text-center text-sm" style={{ color: 'var(--color-muted)' }}>
              Don't have an account?{' '}
              <a href="/signup" className="font-semibold" style={{ color: 'var(--color-primary)' }}>
                Sign up
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-xs" style={{ color: 'var(--color-muted)' }}>
            <p>Your data is safe with us. Read our <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>Privacy Policy</a> and <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>Terms of Service</a>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
