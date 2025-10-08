// src/components/FetchExample.tsx
import { useState, useEffect } from 'react';
import type { User } from '../types';

function FetchExample() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: '20px', border: '2px solid blue', borderRadius: '8px' }}>
      <h2>Fetch API Example</h2>
      
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? 'Loading...' : 'Refetch Users'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {loading && <p>Loading...</p>}

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchExample;