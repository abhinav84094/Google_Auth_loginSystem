import './App.css';
import { GoogleOAuthProvider } from "@react-oauth/google";
import GoogleLoginComponent from './GoogleLogin';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import AdminPanel from './pages/AdminPanel';
import WaitingApproval from './pages/WaitingApproval';
import { useState } from 'react';
import RefreshHandler from './RefreshHandler';
import NotFound from './NotFound';
import AdminPendingUsers from './pages/AdminPendingUsers';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const PrivateRoute = ({ children }) => {
    if (!isAuthenticated) return <Navigate to="/login" />;

    if (user?.status === "pending") return <WaitingApproval token={token} user={user} />;

    if (user?.status === "rejected") return <Navigate to="/login" />;

    return children;
  };

  return (
    <BrowserRouter>
      <RefreshHandler
        setIsAuthenticated={setIsAuthenticated}
        setUser={setUser}
        setToken={setToken}
      />
      <Routes>
        <Route 
          path="/login" 
          element={
            <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
              <GoogleLoginComponent 
                setUser={setUser} 
                setToken={setToken} 
                setIsAuthenticated={setIsAuthenticated} 
              />
            </GoogleOAuthProvider>
          } 
        />
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard token={token} user={user} setUser={setUser} setToken={setToken} setIsAuthenticated={setIsAuthenticated}/>
          </PrivateRoute>
        }/>

        <Route path="/admin" element={
          isAuthenticated && user?.role === "admin" ? (
            <AdminPanel user={user} setUser={setUser(null)} token={token} isAuthenticated={isAuthenticated} setToken={setToken} setIsAuthenticated={setIsAuthenticated} />
            // <AdminPendingUsers user={user} token={token} />       
            ) : <Navigate to="/login" />
        }/>

        <Route path="/waiting-approval" element={<WaitingApproval token={token} user={user} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
