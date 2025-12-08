import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { authenticateUser } from '../../data/repositories/authStorage';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onNavigateToSignUp: () => void;
  onNavigateToForgotPassword: () => void;
}

export function LoginPage({ onLogin, onNavigateToSignUp, onNavigateToForgotPassword }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    const user = authenticateUser(email, password);
    if (user) {
      onLogin(email);
    } else {
      setError('Invalid email or password');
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
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        {/* Food Tracker Branding */}
        <div className="mb-8 flex items-center gap-4">
          <div className="relative">
            <h1 
              className="text-7xl md:text-8xl tracking-tight"
              style={{
                WebkitTextStroke: '3px #D4A539',
                WebkitTextFillColor: 'black',
                color: 'black'
              }}
            >
              FOOD
            </h1>
          </div>
          <div className="bg-[#D4C5E8] px-6 py-4">
            <h1 className="text-7xl md:text-8xl italic text-[#2C3E5C] tracking-tight"
            style={{
                WebkitTextStroke: '3px #76458aff',
                WebkitTextFillColor: 'black',
                color: 'black'
              }}
            >
              TRACKER.
            </h1>
          </div>
        </div>

        {/* Sign In Box */}
        <div className="w-full max-w-md bg-[#D4C5E8] rounded-2xl border-4 border-black p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-[#2C3E5C]">Sign In:</h2>
            <div className="text-right">
              <div className="text-2xl text-[#2C3E5C]">
                P<span className="underline decoration-[#D4A539] decoration-4">NW</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-100 border-2 border-red-500 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-[#2C3E5C] mb-2">
                Username/Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white bg-opacity-60 border-2 border-[#2C3E5C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A539] focus:border-transparent"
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
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4A539] text-[#2C3E5C] py-3 rounded-lg hover:bg-[#C49530] transition-colors border-2 border-[#2C3E5C]"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center text-[#2C3E5C]">
            <p className="mb-2"></p>
            <button 
              onClick={onNavigateToForgotPassword}
              className="text-[#2C3E5C] underline hover:text-[#D4A539]"
            >
              Forgot Password
            </button>
          </div>
        </div>

        <p className="text-center text-[#2C3E5C] mt-6">
          Don't have an account?{' '}
          <button onClick={onNavigateToSignUp} className="text-[#D4A539] hover:underline">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}