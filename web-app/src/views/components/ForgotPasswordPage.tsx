import { useState } from 'react';
import { Utensils, ArrowLeft, CheckCircle } from 'lucide-react';
import { findUserByEmail, updateUserPassword } from '../../data/repositories/authStorage';

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

export function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [step, setStep] = useState<'email' | 'reset' | 'success'>('email');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Email is required');
      return;
    }

    const user = findUserByEmail(email);
    if (!user) {
      setError('No account found with this email');
      return;
    }

    // In a real app, you would send a reset email here
    // For this demo, we'll just proceed to reset step
    setStep('reset');
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const success = updateUserPassword(email, newPassword);
    if (success) {
      setStep('success');
    } else {
      setError('Failed to reset password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center px-4">
      {/* Yellow geometric background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-[70%] h-full bg-[#D4A539]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 60% 100%, 0 100%)'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        {step !== 'success' && (
          <button
            onClick={onBackToLogin}
            className="flex items-center gap-2 text-[#2C3E5C] hover:text-[#D4A539] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </button>
        )}

        <div className="bg-[#D4C5E8] rounded-2xl border-4 border-black p-8">
          <h2 className="text-2xl text-[#2C3E5C] mb-2">
            {step === 'email' && 'Reset Password'}
            {step === 'reset' && 'Create New Password'}
            {step === 'success' && 'Password Reset!'}
          </h2>
          <p className="text-[#2C3E5C] mb-6">
            {step === 'email' && 'Enter your email to reset your password'}
            {step === 'reset' && 'Enter your new password'}
            {step === 'success' && 'Your password has been successfully reset'}
          </p>

          {error && (
            <div className="mb-6 p-3 bg-red-100 border-2 border-red-500 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {step === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-[#2C3E5C] mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white bg-opacity-60 border-2 border-[#2C3E5C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A539] focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4A539] text-[#2C3E5C] py-3 rounded-lg hover:bg-[#C49530] transition-colors border-2 border-[#2C3E5C]"
              >
                Continue
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleResetSubmit} className="space-y-6">
              <div className="p-3 bg-blue-100 border-2 border-blue-500 rounded-lg mb-4">
                <p className="text-blue-700">Resetting password for: {email}</p>
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-[#2C3E5C] mb-2">
                  New Password
                </label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white bg-opacity-60 border-2 border-[#2C3E5C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A539] focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
                <p className="text-[#2C3E5C] mt-1">Minimum 6 characters</p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-[#2C3E5C] mb-2">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white bg-opacity-60 border-2 border-[#2C3E5C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A539] focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4A539] text-[#2C3E5C] py-3 rounded-lg hover:bg-[#C49530] transition-colors border-2 border-[#2C3E5C]"
              >
                Reset Password
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="space-y-6">
              <div className="p-4 bg-green-100 border-2 border-green-500 rounded-lg">
                <p className="text-green-700 text-center">
                  You can now sign in with your new password
                </p>
              </div>

              <button
                onClick={onBackToLogin}
                className="w-full bg-[#D4A539] text-[#2C3E5C] py-3 rounded-lg hover:bg-[#C49530] transition-colors border-2 border-[#2C3E5C]"
              >
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}