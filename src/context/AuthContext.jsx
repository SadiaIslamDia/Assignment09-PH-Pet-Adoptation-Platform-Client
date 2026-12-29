import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/firebase.config';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncJwtCookie = async (firebaseUser) => {
    const idToken = await firebaseUser.getIdToken();
    await axiosClient.post('/auth/jwt', { idToken });
  };

  const registerUser = async (name, email, photoURL, password) => {
    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, {
        displayName: name,
        photoURL: photoURL || '',
      });
      // Force-refresh token so displayName/photoURL claims are included
      const idToken = await credential.user.getIdToken(true);
      await axiosClient.post('/auth/jwt', { idToken });
      setUser({ ...credential.user, displayName: name, photoURL: photoURL || '' });
      return credential.user;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      await syncJwtCookie(credential.user);
      return credential.user;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await syncJwtCookie(credential.user);
      return credential.user;
    } catch (error) {
      if (error?.code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, googleProvider);
        return null;
      }
      setLoading(false);
      throw error;
    }
  };

  const logoutUser = async () => {
    setLoading(true);
    try {
      await axiosClient.post('/auth/logout');
    } finally {
      await signOut(auth);
    }
  };

  useEffect(() => {
    getRedirectResult(auth).catch(() => {});
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          await syncJwtCookie(currentUser);
          setUser(currentUser);
        } else {
          await axiosClient.post('/auth/logout').catch(() => {});
          setUser(null);
        }
      } catch {
        setUser(currentUser);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        registerUser,
        loginUser,
        loginWithGoogle,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
