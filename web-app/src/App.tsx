import { useState, useEffect } from 'react';
import { LoginPage } from './views/components/LoginPage';
import { SignUpPage } from './views/components/SignUpPage';
import { ForgotPasswordPage } from './views/components/ForgotPasswordPage';
import { HomePage } from './views/components/HomePage';
import { CalendarPage } from './views/components/CalendarPage';
import { MealPage } from './views/components/MealPage';
import { DailyMealTracker } from './views/components/DailyMealTracker';
import { Navigation } from './views/components/Navigation';
import { getCurrentUser, setCurrentUser, clearCurrentUser, findUserByEmail } from './data//repositories/authStorage';

// Backend API helpers
async function apiLogin(email: string, password: string) {
const res = await fetch('/api/auth/login', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ email, password })
});
return res.ok ? res.json() : null;
}


async function apiSignUp(email: string, password: string) {
const res = await fetch('/api/auth/signup', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ email, password })
});
return res.ok ? res.json() : null;
}


async function apiGetSession() {
const res = await fetch('/api/auth/session');
return res.ok ? res.json() : null;
}


async function apiLogout() {
await fetch('/api/auth/logout', { method: 'POST' });
}
type Page = 'login' | 'signup' | 'forgotPassword' | 'home' | 'calendar' | 'meal' | 'tracker';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState('');

  // Check for existing session on mount
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setIsAuthenticated(true);
      setUserEmail(user.email);
      setUserId(user.id);
      setCurrentPage('home');
    }
  }, []);

  const handleLogin = (email: string) => {
    const user = findUserByEmail(email);
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setUserEmail(email);
      setUserId(user.id);
      setCurrentPage('home');
    }
  };

  const handleSignUp = (email: string) => {
    const user = findUserByEmail(email);
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setUserEmail(email);
      setUserId(user.id);
      setCurrentPage('home');
    }
  };

  const handleSignOut = () => {
    clearCurrentUser();
    setIsAuthenticated(false);
    setCurrentPage('login');
    setUserEmail('');
    setUserId('');
    setSelectedMealId(null);
  };

  const handleNavigate = (page: Page, mealId?: string, date?: Date) => {
    setCurrentPage(page);
    if (mealId) {
      setSelectedMealId(mealId);
    }
    if (date) {
      setSelectedDate(date);
    }
  };

  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <SignUpPage onSignUp={handleSignUp} onBackToLogin={() => setCurrentPage('login')} />;
    }
    if (currentPage === 'forgotPassword') {
      return <ForgotPasswordPage onBackToLogin={() => setCurrentPage('login')} />;
    }
    return (
      <LoginPage 
        onLogin={handleLogin} 
        onNavigateToSignUp={() => setCurrentPage('signup')}
        onNavigateToForgotPassword={() => setCurrentPage('forgotPassword')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        userEmail={userEmail}
        onSignOut={handleSignOut}
      />
      <main>
        {currentPage === 'home' && <HomePage userId={userId} onNavigate={handleNavigate} />}
        {currentPage === 'calendar' && <CalendarPage userId={userId} onNavigate={handleNavigate} />}
        {currentPage === 'meal' && <MealPage mealId={selectedMealId} onNavigate={handleNavigate} />}
        {currentPage === 'tracker' && <DailyMealTracker userId={userId} selectedDate={selectedDate} />}
      </main>
    </div>
  );
}