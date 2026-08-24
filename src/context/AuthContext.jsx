import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Simple SHA-256 helper function for password security hashing
export async function hashPassword(password) {
  if (!password) return '';
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + '_findio_salt_2026');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch (err) {
    // Fallback simple hash for older environments
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      hash = (hash << 5) - hash + password.charCodeAt(i);
      hash |= 0;
    }
    return 'h_' + Math.abs(hash).toString(36);
  }
}

export function AuthProvider({ children }) {
  // Load current session from localStorage (default null if not logged in)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('findio_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('findio_current_user');
  });

  // Sync session changes to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('findio_current_user', JSON.stringify(user));
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem('findio_current_user');
      setIsAuthenticated(false);
    }
  }, [user]);

  // Load all registered users from database
  const getRegisteredUsers = () => {
    try {
      const db = localStorage.getItem('findio_users_db');
      return db ? JSON.parse(db) : [];
    } catch {
      return [];
    }
  };

  // Save updated users database
  const saveRegisteredUsers = (usersList) => {
    localStorage.setItem('findio_users_db', JSON.stringify(usersList));
  };

  /**
   * Secure Signup Function
   */
  const signup = async ({ name, email, password, college = '' }) => {
    const trimmedName = name?.trim();
    const trimmedEmail = email?.trim().toLowerCase();

    if (!trimmedName) {
      return { success: false, message: 'Please enter your full name.' };
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      return { success: false, message: 'Please enter a valid email address.' };
    }
    if (!password || password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters long.' };
    }

    const users = getRegisteredUsers();
    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (existing) {
      return {
        success: false,
        message: 'An account with this email address already exists. Please sign in instead.',
      };
    }

    const hashedPassword = await hashPassword(password);

    const newUser = {
      id: `usr_${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      passwordHash: hashedPassword,
      college: college.trim() || 'Software Engineer',
      branch: 'Computer Science & Engineering',
      role: 'Student & Developer',
      graduationYear: '2026',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(trimmedName)}`,
      codingProfile: { streakDays: 1, problemsSolved: 0 },
      skills: ['React', 'JavaScript', 'Python', 'Tailwind CSS', 'Node.js'],
      bio: `Student & developer on find.io platform.`,
      socials: { github: '', linkedin: '', portfolio: '' },
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveRegisteredUsers(users);

    // Automatically log in the user
    setUser(newUser);
    setIsAuthenticated(true);

    return { success: true, user: newUser };
  };

  /**
   * Secure Login Function
   */
  const login = async ({ email, password }) => {
    const trimmedEmail = email?.trim().toLowerCase();

    if (!trimmedEmail) {
      return { success: false, message: 'Please enter your registered email address.' };
    }
    if (!password) {
      return { success: false, message: 'Please enter your password.' };
    }

    const users = getRegisteredUsers();
    const matchedUser = users.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (!matchedUser) {
      return {
        success: false,
        message: 'No account found with this email address. Please register first.',
      };
    }

    const hashedPassword = await hashPassword(password);

    if (matchedUser.passwordHash !== hashedPassword) {
      return {
        success: false,
        message: 'Incorrect password. Please check your credentials and try again.',
      };
    }

    // Set user session
    setUser(matchedUser);
    setIsAuthenticated(true);

    return { success: true, user: matchedUser };
  };

  /**
   * Logout Function
   */
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('findio_current_user');
  };

  /**
   * Profile Update Function
   */
  const updateProfile = (updatedFields) => {
    if (!user) return;
    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);

    // Sync in registered users database
    const users = getRegisteredUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx] = updatedUser;
      saveRegisteredUsers(users);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
