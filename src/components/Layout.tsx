// src/components/Layout.tsx
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout() {
  const { user, logout } = useAuth();

  return (
    <div>
      {/* Header */}
      <header style={{ 
        padding: '20px', 
        backgroundColor: '#f5f5f5', 
        borderBottom: '2px solid #ddd' 
      }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <NavLink 
              to="/" 
              style={({ isActive }) => ({
                marginRight: '20px',
                padding: '8px 16px',
                textDecoration: 'none',
                borderRadius: '4px',
                backgroundColor: isActive ? '#007bff' : 'transparent',
                color: isActive ? 'white' : '#007bff'
              })}
            >
              Home
            </NavLink>
            <NavLink 
              to="/about"
              style={({ isActive }) => ({
                marginRight: '20px',
                padding: '8px 16px',
                textDecoration: 'none',
                borderRadius: '4px',
                backgroundColor: isActive ? '#007bff' : 'transparent',
                color: isActive ? 'white' : '#007bff'
              })}
            >
              About
            </NavLink>
            <NavLink 
              to="/users"
              style={({ isActive }) => ({
                marginRight: '20px',
                padding: '8px 16px',
                textDecoration: 'none',
                borderRadius: '4px',
                backgroundColor: isActive ? '#007bff' : 'transparent',
                color: isActive ? 'white' : '#007bff'
              })}
            >
              Users
            </NavLink>
            {user && (
              <NavLink 
                to="/dashboard"
                style={({ isActive }) => ({
                  marginRight: '20px',
                  padding: '8px 16px',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  backgroundColor: isActive ? '#007bff' : 'transparent',
                  color: isActive ? 'white' : '#007bff'
                })}
              >
                Dashboard
              </NavLink>
            )}
          </div>
          
          <div>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span>Hello, {user.username}</span>
                <button 
                  onClick={logout}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink 
                to="/login"
                style={{
                  padding: '8px 16px',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  backgroundColor: '#28a745',
                  color: 'white'
                }}
              >
                Login
              </NavLink>
            )}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main style={{ padding: '20px', minHeight: '500px' }}>
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;