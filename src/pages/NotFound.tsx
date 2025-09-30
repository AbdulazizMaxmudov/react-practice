// src/pages/NotFound.tsx
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ fontSize: '72px' }}>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/">Go Home</Link>
    </div>
  );
}