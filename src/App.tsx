import React, { useState } from 'react';
import ClassCounter from './components/ClassCounter';
import FunctionalCounter from './components/FunctionalCounter';

const App: React.FC = () => {
  // Conditional Rendering uchun state-lar
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string>('guest');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return (
    <>
      <h1>React Components</h1>
      
      {/* 1. Counter Components */}
      <ClassCounter initialValue={5} />
      <FunctionalCounter initialValue={10} />

      <hr />

      {/* 2. Conditional Rendering Examples */}
      <h2>Conditional Rendering</h2>

      {/* 2.1. If/Else with Ternary Operator */}
      <div>
        <h3>Login Status:</h3>
        {isLoggedIn ? (
          <p>Welcome! You are logged in.</p>
        ) : (
          <p>Please log in.</p>
        )}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>

      {/* 2.2. Logical && Operator */}
      <div>
        <h3>Admin Panel:</h3>
        {isLoggedIn && userRole === 'admin' && (
          <div style={{background: 'lightblue', padding: '10px'}}>
            🔐 Admin Panel - Secret Content
          </div>
        )}
        {isLoggedIn && (
          <select 
            value={userRole} 
            onChange={(e) => setUserRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        )}
      </div>

      {/* 2.3. Multiple Conditions with Switch */}
      <div>
        <h3>User Role Display:</h3>
        {(() => {
          switch (userRole) {
            case 'admin':
              return <span style={{color: 'red'}}>👑 Administrator</span>;
            case 'user':
              return <span style={{color: 'blue'}}>👤 Regular User</span>;
            default:
              return <span style={{color: 'gray'}}>👻 Guest</span>;
          }
        })()}
      </div>

      {/* 2.4. Loading State */}
      <div>
        <h3>Loading Example:</h3>
        <button onClick={() => setIsLoading(!isLoading)}>
          Toggle Loading
        </button>
        {isLoading ? (
          <p>⏳ Loading...</p>
        ) : (
          <p>✅ Content loaded!</p>
        )}
      </div>

      {/* 2.5. Complex Conditional */}
      <div>
        <h3>Complex Condition:</h3>
        {isLoggedIn ? (
          userRole === 'admin' ? (
            <div style={{background: 'gold', padding: '5px'}}>
              🏆 Admin Dashboard
            </div>
          ) : (
            <div style={{background: 'lightgreen', padding: '5px'}}>
              📱 User Dashboard  
            </div>
          )
        ) : (
          <div style={{background: 'lightcoral', padding: '5px'}}>
            🚪 Please login to access dashboard
          </div>
        )}
      </div>

    </>
  );
};

export default App;