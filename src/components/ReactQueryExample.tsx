// src/components/ReactQueryExample.tsx
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import type { User } from '../types';

function ReactQueryExample() {
  const { data: users, isLoading, error, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await api.get<User[]>('/users');
      return response.data;
    },
  });

  return (
    <div style={{ padding: '20px', border: '2px solid red', borderRadius: '8px' }}>
      <h2>React Query Example</h2>
      
      <button onClick={() => refetch()} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Refetch Users'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error instanceof Error ? error.message : 'Error'}</p>}

      {isLoading && <p>Loading...</p>}

      <ul>
        {users?.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReactQueryExample;