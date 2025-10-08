// src/components/AxiosExample.tsx
import { useState, useEffect } from 'react';
import api from '../api/axios';
import type { User } from '../types';

function AxiosExample() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await api.get<User[]>('/users');
      setUsers(response.data);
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
    <div style={{ padding: '20px', border: '2px solid green', borderRadius: '8px' }}>
      <h2>Axios Example</h2>
      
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

export default AxiosExample;