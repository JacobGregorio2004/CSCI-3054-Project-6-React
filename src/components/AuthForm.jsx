import { useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updatePassword,
    reauthenticateWithCredential,
    EmailAuthProvider
} from 'firebase/auth';

import { auth } from '../firebase-config';

function AuthForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);
    const [authMessage, setAuthMessage] = useState('');
    const [passwordMessage, setPasswordMessage] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [authLoading, setAuthLoading] = useState(true);
    const [isWorking, setIsWorking] = useState(false);
      // Check whether a user is currently signed in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setAuthLoading(false);
      },
      (error) => {
        setAuthMessage('Unable to check login status: ' + error.message);
        setAuthLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  // Handle login and signup
  async function handleAuthSubmit(event) {
    event.preventDefault();

    const action = event.nativeEvent.submitter?.value;

    setIsWorking(true);
    setAuthMessage(action === 'signup' ? 'Creating account...' : 'Logging in...');

    try {
      if (action === 'signup') {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
        setAuthMessage('Account created successfully!');
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setAuthMessage('Login successful!');
      }

      setPassword('');
    } catch (error) {
      setAuthMessage('Authentication failed: ' + error.message);
    } finally {
      setIsWorking(false);
    }
  }

  // Log out the current user
  async function handleLogout() {
    setIsWorking(true);
    setAuthMessage('Logging out...');

    try {
      await signOut(auth);
      setAuthMessage('Logged out successfully!');
    } catch (error) {
      setAuthMessage('Logout failed: ' + error.message);
    } finally {
      setIsWorking(false);
    }
  }

  // Change the current user's password
  async function handleChangePassword(event) {
    event.preventDefault();

    if (!user || !user.email) {
      setPasswordMessage('You must be logged in.');
      return;
    }

    setIsWorking(true);
    setPasswordMessage('Updating password...');

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );

      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);

      setPasswordMessage('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (error) {
      setPasswordMessage('Unable to change password: ' + error.message);
    } finally {
      setIsWorking(false);
    }
  }

  return (
    <>
      {authLoading ? (
        <p role="status">Checking login status...</p>
      ) : (
        <>
          {user ? (
            <>
              <p>Logged in as: {user.email}</p>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isWorking}
              >
                Log Out
              </button>

              <h3>Change Password</h3>

              <form className="login-signup" onSubmit={handleChangePassword}>
                <label htmlFor="currentPassword">Current Password:</label>
                <input
                  type="password"
                  id="currentPassword"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <label htmlFor="newPassword">New Password:</label>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />

                <button type="submit" disabled={isWorking}>
                  Change Password
                </button>
              </form>

              <p role="status" aria-live="polite">{passwordMessage}</p>
            </>
          ) : (
            <>
              <p>You are not logged in.</p>

              <form className="login-signup" onSubmit={handleAuthSubmit}>
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />

                <label htmlFor="password">Password:</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  minLength={6}
                  required
                />

                <button type="submit" value="login" disabled={isWorking}>
                  Login
                </button>
                <button type="submit" value="signup" disabled={isWorking}>
                  Sign Up
                </button>
              </form>
            </>
          )}

          <p role="status" aria-live="polite">{authMessage}</p>
        </>
      )}
    </>
  );
}

export default AuthForm;