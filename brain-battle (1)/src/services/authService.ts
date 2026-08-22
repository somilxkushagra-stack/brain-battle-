import { AuthUser, GameCategory } from '../types/game';

export interface PasswordCriteria {
  minLength: boolean;
  hasNumber: boolean;
  hasUppercase: boolean;
}

export type PasswordStrength = 'Weak' | 'Medium' | 'Strong';

const SESSION_KEY = 'brain_battle_session_user';
const USERS_REGISTRY_KEY = 'brain_battle_registered_users';

export const authService = {
  // Validate email format
  isValidEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
  },

  // Calculate password strength & criteria check
  checkPasswordStrength(password: string): {
    criteria: PasswordCriteria;
    strength: PasswordStrength;
    score: number;
  } {
    const criteria: PasswordCriteria = {
      minLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasUppercase: /[A-Z]/.test(password),
    };

    let score = 0;
    if (criteria.minLength) score += 1;
    if (criteria.hasNumber) score += 1;
    if (criteria.hasUppercase) score += 1;
    if (password.length >= 12 && /[^A-Za-z0-9]/.test(password)) score += 1;

    let strength: PasswordStrength = 'Weak';
    if (score >= 3) {
      strength = 'Strong';
    } else if (score >= 2) {
      strength = 'Medium';
    } else {
      strength = 'Weak';
    }

    return { criteria, strength, score: Math.min(3, score) };
  },

  // Get currently active session user (if any)
  getCurrentUser(): AuthUser | null {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      if (!stored) return null;
      return JSON.parse(stored);
    } catch {
      return null;
    }
  },

  // Mock Login API
  async login(email: string, password: string): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
    // Artificial latency for authentic competitive gaming feel
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!email.trim() || !password) {
      return { success: false, error: '⚠ Please complete this field.' };
    }

    if (!this.isValidEmail(email)) {
      return { success: false, error: '⚠ Please enter a valid email address.' };
    }

    // Check registered users or allow default test warrior
    const usersStr = localStorage.getItem(USERS_REGISTRY_KEY);
    const users: Array<AuthUser & { passwordHash: string }> = usersStr ? JSON.parse(usersStr) : [];
    
    // Simple hash check for mock auth (never plain-text)
    const passHash = btoa(password);
    const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());

    if (found) {
      if (found.passwordHash === passHash) {
        const { passwordHash: _, ...safeUser } = found;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
        return { success: true, user: safeUser };
      } else {
        return { success: false, error: '⚠ Email or password is incorrect.' };
      }
    }

    // Default demo login for instant ease of testing
    if (password.length >= 6) {
      const demoUser: AuthUser = {
        id: `warrior-${Date.now()}`,
        username: email.split('@')[0] || 'BrainWarrior',
        email: email.trim().toLowerCase(),
        avatar: '🧠',
        favoriteChallenge: 'pattern',
        createdAt: new Date().toISOString()
      };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(demoUser));
      return { success: true, user: demoUser };
    }

    return { success: false, error: '⚠ Email or password is incorrect.' };
  },

  // Mock Register API
  async register(
    username: string, 
    email: string, 
    password: string, 
    confirmPassword: string
  ): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
    await new Promise((resolve) => setTimeout(resolve, 900));

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      return { success: false, error: '⚠ Please complete this field.' };
    }

    if (!this.isValidEmail(email)) {
      return { success: false, error: '⚠ Please enter a valid email address.' };
    }

    if (password !== confirmPassword) {
      return { success: false, error: "⚠ Passwords don't match." };
    }

    const { criteria } = this.checkPasswordStrength(password);
    if (!criteria.minLength || !criteria.hasNumber || !criteria.hasUppercase) {
      return { success: false, error: '⚠ Password does not meet security requirements.' };
    }

    const newUser: AuthUser & { passwordHash: string } = {
      id: `warrior-${Date.now()}`,
      username: username.trim(),
      email: email.trim().toLowerCase(),
      avatar: '⚡',
      favoriteChallenge: 'logic',
      createdAt: new Date().toISOString(),
      passwordHash: btoa(password) // simple mock hash
    };

    // Store in mock user database
    try {
      const usersStr = localStorage.getItem(USERS_REGISTRY_KEY);
      const users: Array<AuthUser & { passwordHash: string }> = usersStr ? JSON.parse(usersStr) : [];
      const updated = [...users.filter(u => u.email !== newUser.email), newUser];
      localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    const { passwordHash: _, ...safeUser } = newUser;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  },

  // Mock Social Login (Google / GitHub)
  async socialLogin(provider: 'google' | 'github'): Promise<{ success: boolean; user: AuthUser }> {
    await new Promise((resolve) => setTimeout(resolve, 750));

    const providerUsernames: Record<string, string> = {
      google: 'GoogleChampion',
      github: 'OctoSynapse'
    };

    const providerAvatars: Record<string, string> = {
      google: '👑',
      github: '🥷'
    };

    const user: AuthUser = {
      id: `${provider}-${Date.now()}`,
      username: providerUsernames[provider] || 'CyberWarrior',
      email: `player.${provider}@brainbattle.arena`,
      avatar: providerAvatars[provider] || '⚡',
      favoriteChallenge: 'reaction',
      createdAt: new Date().toISOString()
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return { success: true, user };
  },

  // Update profile attributes (avatar, username, favorite challenge)
  async updateProfile(user: AuthUser, updates: Partial<AuthUser>): Promise<AuthUser> {
    const updated = { ...user, ...updates };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    
    try {
      const usersStr = localStorage.getItem(USERS_REGISTRY_KEY);
      if (usersStr) {
        const users = JSON.parse(usersStr);
        const nextUsers = users.map((u: AuthUser) => u.id === updated.id ? { ...u, ...updates } : u);
        localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(nextUsers));
      }
    } catch {
      // ignore
    }

    return updated;
  },

  // Logout
  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  }
};
