import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function RefreshHandler({ setIsAuthenticated, setUser, setToken }) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            setIsAuthenticated(true);
            setToken(storedToken);
            setUser(JSON.parse(storedUser));

            if (location.pathname === '/' || location.pathname === '/login') {
                const user = JSON.parse(storedUser);
                if (user.status === 'pending') navigate('/waiting-approval', { replace: true });
                else if (user.role === 'admin') navigate('/admin', { replace: true });
                else navigate('/dashboard', { replace: true });
            }
        }
    }, [location, navigate, setIsAuthenticated, setUser, setToken]);

    return null;
}

export default RefreshHandler;
