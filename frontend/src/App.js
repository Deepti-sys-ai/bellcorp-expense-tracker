import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './Login';
import Dashboard from './Dashboard';

const Home = () => {
  const { user, loading } = useAuth(); // Assuming your context has a loading state

  if (loading) return <div>Loading Bellcorp Dashboard...</div>;
  
  return user ? <Dashboard /> : <Login />;
};

function App() {
  return (
    <AuthProvider>
      <Home />
    </AuthProvider>
  );
}

export default App;