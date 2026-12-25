import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import DashboardLayout from '../layout/DashboardLayout';



const ProtectedRoute = ({children}) => {

    const isAuthenticated = true; // Replace with your authentication logic

    if (loading) {
    <div>Loading...</div>
    }

    if(!isAuthenticated){
        return <Navigate to="/login" replace />;
    }

  return (
    <DashboardLayoute>{children ? children : <Outlet/>}</DashboardLayoute>
  );
}

export default ProtectedRoute;
