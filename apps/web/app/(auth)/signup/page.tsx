'use client';

import { Mail, Lock, Eye, EyeOff, User, BookOpen, TrendingUp, Zap, BarChart3, Lightbulb } from 'lucide-react';
import TopNavbar from '@/components/topnavbar';
import Image from 'next/image';
import {FcGoogle} from 'react-icons/fc'
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema, type SignupFormData } from '@/lib/schema/signupSchema';
import { api } from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    setApiError(null);
    try {
      // Exclude terms from the API request
      const { terms, ...signupData } = data;
      const response = await api.post('/auth/signup', signupData);
      console.log('Signup successful:', response.data);
      // Redirect to dashboard or home
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.error || 'Signup failed. Please try again.';
      setApiError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopNavbar />
      
      <div className="grid grid-cols-2 gap-16 max-w-7xl mx-auto px-8 py-8">
        {/* Left Side */}
        
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
            Create your account
          </h1>
          <p className="text-sm mb-12" style={{ color: 'var(--color-muted)' }}>
            Join FocusBee and start your journey towards focused learning and growth.
          </p>

          {/* Brain Image */}
          <div className="relative h-80 mb-12 flex items-center justify-center">
            <Image
              src="/signup.png"
              alt="FocusBee Mascot"
              width={500}
              height={500}
              priority
              style={{ objectFit: 'contain' }}
            />
          </div>

          {/* Features */}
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

        {/* Right Side - Form */}
               <div className="p-10 rounded-2xl shadow-sm" style={{ backgroundColor: 'var(--color-surface)' }}>
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
            Sign up for FocusBee
          </h2>
          <p className="mb-8  text-sm" style={{ color: 'var(--color-muted)' }}>
            Start your learning adventure today!
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 mb-8">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition"
                  style={{
                    borderColor: errors.fullName ? '#DC2626' : '#E2E8F0',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                  {...register('fullName')}
                />
              </div>
              {errors.fullName && (
                <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition"
                  style={{
                    borderColor: errors.email ? '#DC2626' : '#E2E8F0',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  className="w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none transition"
                  style={{
                    borderColor: errors.password ? '#DC2626' : '#E2E8F0',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  className="w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none transition"
                  style={{
                    borderColor: errors.confirmPassword ? '#DC2626' : '#E2E8F0',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                  {...register('confirmPassword')}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-600 mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 w-4 h-4 rounded"
                style={{ accentColor: 'var(--color-primary)' }}
                {...register('terms')}
              />
              <label htmlFor="terms" className="text-sm" style={{ color: 'var(--color-muted)' }}>
                I agree to the{' '}
                <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>
                  Privacy Policy
                </a>
              </label>
            </div>
            {errors.terms && (
              <p className="text-xs text-red-600">{errors.terms.message}</p>
            )}

            {/* Error Message */}
            {apiError && (
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                <p className="text-sm font-medium">{apiError}</p>
              </div>
            )}

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 text-white font-semibold rounded-lg transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              {isLoading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>

          {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px" style={{ backgroundColor: '#E5E7EB' }} />
              <span className="text-sm" style={{ color: 'var(--color-muted)' }}>or continue with</span>
              <div className="flex-1 h-px" style={{ backgroundColor: '#E5E7EB' }} />
            </div>

          {/* Social Signup */}
          <div className="flex gap-4 mb-8">
            <button
              type="button"
              className="flex-1 py-3 border rounded-lg flex items-center justify-center gap-2 font-medium transition hover:bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: 'var(--color-text)' }}
            >
             <FcGoogle size={18} />
              Google
            </button>

            <button
              type="button"
              className="flex-1 py-3 border rounded-lg flex items-center justify-center gap-2 font-medium transition hover:bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: 'var(--color-text)' }}
            >
          
              Apple
            </button>

            <button
              type="button"
              className="flex-1 py-3 border rounded-lg flex items-center justify-center gap-2 font-medium transition hover:bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: 'var(--color-text)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.4 24v-11.85H8.8V8.77h2.6V6.57c0-2.58 1.56-3.98 3.88-3.98 1.1 0 2.05.08 2.32.12v2.69h-1.59c-1.25 0-1.49.6-1.49 1.47v1.92h2.98l-.39 3.38h-2.59V24z" />
              </svg>
              Microsoft
            </button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-sm" style={{ color: 'var(--color-muted)' }}>
            Already have an account?{' '}
            <a href="/login" className="font-medium" style={{ color: 'var(--color-primary)' }}>
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t py-6 text-center text-sm" style={{ borderColor: '#E2E8F0', color: 'var(--color-muted)' }}>
        Your data is safe with us. Read our{' '}
        <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>
          Privacy Policy
        </a>{' '}
        and{' '}
        <a href="#" className="hover:underline" style={{ color: 'var(--color-primary)' }}>
          Terms of Service
        </a>
        .
      </div>
    </div>
  );
}
