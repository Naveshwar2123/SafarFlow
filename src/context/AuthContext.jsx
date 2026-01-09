import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    signInWithPopup,
    RecaptchaVerifier,
    updateProfile,
    linkWithCredential,
    EmailAuthProvider,
    signInWithPhoneNumber
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = (identifier, password) => {
        // Check if identifier is a phone number (starts with + or contains digits)
        // We assume valid email doesn't start with + and has @
        let email = identifier;
        if (!identifier.includes('@')) {
            // It's a phone number, convert to our internal email format
            // Sanitize: remove spaces, ensure +91 etc.
            let phone = identifier.replace(/\s/g, '');
            if (!phone.startsWith('+')) phone = '+91' + phone;
            email = `${phone}@safarflow.app`;
        }
        return signInWithEmailAndPassword(auth, email, password);
    };

    const register = async (name, email, password, phoneNumber) => {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, {
            displayName: name
        });
        // We can't easily save phoneNumber to the user profile without Firestore or linking credentials.
        // For now, we'll just attach it to the local user object state so it's available in the valid session.
        setUser({ ...result.user, displayName: name, phoneNumber: phoneNumber });
        return result;
    };

    const googleSignIn = () => {
        return signInWithPopup(auth, googleProvider);
    };

    const logout = () => {
        return signOut(auth);
    };

    const setUpRecaptcha = (elementId) => {
        // If verifier exists, clear it first to avoid "element removed" errors on re-renders
        if (window.recaptchaVerifier) {
            try {
                window.recaptchaVerifier.clear();
            } catch (e) {
                console.warn("Could not clear old recaptcha", e);
            }
            window.recaptchaVerifier = null;
        }

        window.recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
            'size': 'invisible',
            'callback': (response) => {
                // reCAPTCHA solved, allow signInWithPhoneNumber.
            }
        });
    };

    const phoneSignIn = (phoneNumber) => {
        const appVerifier = window.recaptchaVerifier;
        return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    };

    // New helper to link password to verify phone user
    const linkPhoneWithPassword = async (user, password) => {
        const phoneIndex = user.phoneNumber;
        if (!phoneIndex) throw new Error("No phone number found on user");

        const credential = EmailAuthProvider.credential(
            `${phoneIndex}@safarflow.app`,
            password
        );
        return linkWithCredential(user, credential);
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            register,
            googleSignIn,
            logout,
            phoneSignIn,
            setUpRecaptcha,
            linkPhoneWithPassword,
            loading
        }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
