/**
 * Utility for persisting trip data
 * Supports both LocalStorage (Guest) and Firestore (Logged In)
 */
import { db, auth } from '../firebase';
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from 'firebase/firestore';

const STORAGE_KEY = 'safarflow_trips';

// --- Local Storage Helpers (Legacy/Guest) ---

export const getSavedTrips = () => {
    try {
        const trips = localStorage.getItem(STORAGE_KEY);
        return trips ? JSON.parse(trips) : [];
    } catch (error) {
        console.error('Error reading trips from storage:', error);
        return [];
    }
};

export const saveTrip = (trip) => {
    try {
        const trips = getSavedTrips();
        const newTrip = {
            ...trip,
            id: trip.id || Date.now(),
            savedAt: new Date().toISOString(),
            status: 'Saved',
            type: 'upcoming'
        };

        const updatedTrips = [newTrip, ...trips];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTrips));
        return newTrip;
    } catch (error) {
        console.error('Error saving trip:', error);
        return null;
    }
};

// --- Firestore Helpers (Authenticated) ---

export const saveTripToFirestore = async (trip) => {
    const user = auth.currentUser;
    if (!user) {
        console.warn("No user logged in, falling back to local storage");
        return saveTrip(trip);
    }

    try {
        const tripsRef = collection(db, 'users', user.uid, 'trips');
        const newTrip = {
            ...trip,
            userId: user.uid,
            savedAt: serverTimestamp(),
            status: 'Saved',
            type: 'upcoming'
        };

        const docRef = await addDoc(tripsRef, newTrip);
        console.log("Trip saved to Firestore with ID: ", docRef.id);
        return { ...newTrip, id: docRef.id };
    } catch (error) {
        console.error("Error saving trip to Firestore:", error);
        throw error;
    }
};

export const getUserTrips = async () => {
    const user = auth.currentUser;
    if (!user) return getSavedTrips(); // Fallback

    try {
        const tripsRef = collection(db, 'users', user.uid, 'trips');
        // Order by savedAt desc
        const q = query(tripsRef, orderBy('savedAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const trips = [];
        querySnapshot.forEach((doc) => {
            trips.push({ id: doc.id, ...doc.data() });
        });
        return trips;
    } catch (error) {
        console.error("Error fetching trips from Firestore:", error);
        return [];
    }
};

export const saveCompletedTripToFirestore = async (trip, bookingDetails) => {
    const user = auth.currentUser;
    if (!user) {
        return saveCompletedTrip(trip, bookingDetails);
    }

    try {
        const tripsRef = collection(db, 'users', user.uid, 'trips');

        // Check for duplicate saves (optional logic, skipping for now for simplicity)

        const completedTrip = {
            ...trip,
            userId: user.uid,
            bookingDetails,
            status: 'Upcoming',
            type: 'upcoming',
            isBooked: true,
            bookedHotel: bookingDetails.hotel || null,
            savedAt: serverTimestamp()
        };

        const docRef = await addDoc(tripsRef, completedTrip);
        return { ...completedTrip, id: docRef.id };
    } catch (error) {
        console.error("Error saving booked trip to Firestore:", error);
        throw error;
    }
};

