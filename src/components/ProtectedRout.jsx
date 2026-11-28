import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase-config';

function ProtectedRoute() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // Check whether the user is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      },
      (error) => {
        setErrorMessage(error.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  // Wait until Firebase finishes checking authentication
  if (loading) {
    return <p role="status">Checking login status...</p>;
  }

  // Display an error if Firebase cannot check authentication
  if (errorMessage) {
    return <p role="alert">Authentication error: {errorMessage}</p>;
  }

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Allow logged-in users to access the requested page
  return <Outlet />;
}

export default ProtectedRoute;