// src/pages/Home.tsx
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export function Home() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Home</h1>
      {user ? (
        <p>Welcome, {user.username}!</p>
      ) : (
        <p>Please <Link to="/login">login</Link></p>
      )}
    </div>
  );
}