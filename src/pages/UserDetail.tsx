// src/pages/UserDetail.tsx
import { useParams, useNavigate } from 'react-router-dom';

const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
  { id: 3, name: 'Bob Johnson' }
];

export function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = users.find(u => u.id === Number(id));

  if (!user) {
    return <div><h1>User Not Found</h1></div>;
  }

  return (
    <div>
      <h1>User Detail: {user.name}</h1>
      <p>ID: {user.id}</p>
      <button onClick={() => navigate('/users')}>Back to Users</button>
    </div>
  );
}