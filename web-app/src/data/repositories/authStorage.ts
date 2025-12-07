export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

// Get all users
export const getAllUsers = (): User[] => {
  try {
    const stored = localStorage.getItem('users');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Save user
export const saveUser = (user: User): void => {
  const users = getAllUsers();
  localStorage.setItem('users', JSON.stringify([...users, user]));
};

// Find user by email
export const findUserByEmail = (email: string): User | null => {
  const users = getAllUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
};

// Authenticate user
export const authenticateUser = (email: string, password: string): User | null => {
  const user = findUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return null;
};

// Update user password
export const updateUserPassword = (email: string, newPassword: string): boolean => {
  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (userIndex !== -1) {
    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
  return false;
};

// Get current user from session
export const getCurrentUser = (): User | null => {
  try {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

// Set current user session
export const setCurrentUser = (user: User): void => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

// Clear current user session
export const clearCurrentUser = (): void => {
  localStorage.removeItem('currentUser');
};
