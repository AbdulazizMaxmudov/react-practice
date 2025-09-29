import { useState, createContext, useContext, type ReactNode } from 'react';

// 🔹 Theme Context tipi
interface ThemeContextType {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<string>('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemedButton must be used within a ThemeProvider");
  }

  const { theme, setTheme } = context;

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      style={{
        background: theme === 'light' ? 'white' : 'black',
        color: theme === 'light' ? 'black' : 'white',
        padding: '10px',
      }}
    >
      Current theme: {theme} (Click to toggle)
    </button>
  );
}

// 🔹 User Context tipi
interface User {
  name: string;
  age: number;
}

interface UserContextType {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({ name: 'John', age: 25 });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function UserProfile() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("UserProfile must be used within a UserProvider");
  }

  const { user, setUser } = context;

  return (
    <div>
      <p>
        User: {user.name} ({user.age} years old)
      </p>
      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
        Age + 1
      </button>
    </div>
  );
}

// 🔹 Root Component
export default function UseContextExamples() {
  return (
    <div>
      <h3>Theme Context</h3>
      <ThemeProvider>
        <ThemedButton />
      </ThemeProvider>

      <h3>User Context</h3>
      <UserProvider>
        <UserProfile />
      </UserProvider>
    </div>
  );
}
