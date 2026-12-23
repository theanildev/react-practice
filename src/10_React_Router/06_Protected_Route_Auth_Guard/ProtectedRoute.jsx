import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * Guards private routes. When signed out, redirects to /login while
 * stashing the attempted location so login can send the user right back.
 */
export default function ProtectedRoute({ isAuthenticated, children }) {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
