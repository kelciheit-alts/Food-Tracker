import { useState } from 'react';
import { Utensils, ArrowLeft } from 'lucide-react';
import { findUserByEmail, saveUser } from '../../data/repositories/authStorage';

interface SignUpPageProps {
  onSignUp: (email: string) => void;
  onBackToLogin: () => void;
}

export function SignUpPage({ onSignUp, onBackToLogin }: SignUpPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Check if user exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      setError('An account with this email already exists');
      return;
    }

    // Create new user
    const newUser = {
      id: `user_${Date.now()}`,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    saveUser(newUser);
    onSignUp(email);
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
        <button
          onClick={onBackToLogin}
          className="flex items-center gap-2 text-[#2C3E5C] hover:text-[#D4A539] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </button>

        <div className="bg-[#D4C5E8] rounded-2xl border-4 border-black p-8">
          <h2 className="text-2xl text-[#2C3E5C] mb-6">Create Account</h2>

          {error && (
            <div className="mb-6 p-3 bg-red-100 border-2 border-red-500 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div>
              <label htmlFor="password" className="block text-[#2C3E5C] mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}