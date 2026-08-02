import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  updateProfile as updateFirebaseProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { syncUserWithBackend, fetchProfile } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null); // MongoDB user doc (has role)
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const data = await fetchProfile();
      setProfile(data);
    } catch (err) {
      setProfile(null);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await loadProfile();
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // const register = async (name, email, password) => {
  //   const cred = await createUserWithEmailAndPassword(auth, email, password);
  //   await updateFirebaseProfile(cred.user, { displayName: name });
  //   const data = await syncUserWithBackend("register", { name, email });
  //   setProfile(data);
  //   return data;
  // };

const register = async (name, email, password) => {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    await updateFirebaseProfile(cred.user, {
      displayName: name,
    });

    await cred.user.reload();

    const firebaseUser = auth.currentUser;

    const data = await syncUserWithBackend("register", {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName,
      email: firebaseUser.email,
      photoURL: firebaseUser.photoURL || "",
      provider: "password",
    });

    setProfile(data);
    return data;
  } catch (error) {
    console.log("Firebase Error Code:", error.code);
    console.log("Firebase Error Message:", error.message);
    throw error;
  }
};




  // const login = async (email, password) => {
  //   await signInWithEmailAndPassword(auth, email, password);
  //   const data = await syncUserWithBackend("login");
  //   setProfile(data);
  //   return data;
  // };

  const login = async (email, password) => {
  try {
    const cred = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = cred.user;

    const data = await syncUserWithBackend("login", {
      uid: user.uid,
      email: user.email,
      name: user.displayName || "",
      photoURL: user.photoURL || "",
      provider: "password",
    });

    setProfile(data);

    return data;
  } catch (error) {
    console.log("Firebase Login Error Code:", error.code);
    console.log("Firebase Login Error:", error.message);
    throw error;
  }
};



//   const login = async (email, password) => {

//   const cred = await signInWithEmailAndPassword(
//     auth,
//     email,
//     password
//   );

//   const user = cred.user;

//   const data = await syncUserWithBackend("login", {
//     uid: user.uid,
//     email: user.email,
//     name: user.displayName || "",
//     photoURL: user.photoURL || "",
//     provider: "password"
//   });

//   setProfile(data);

//   return data;
// };


  // const loginWithGoogle = async () => {
  //   const cred = await signInWithPopup(auth, googleProvider);
  //   const data = await syncUserWithBackend("google", {
  //     name: cred.user.displayName,
  //     photoURL: cred.user.photoURL,
  //   });
  //   setProfile(data);
  //   return data;
  // };

const loginWithGoogle = async () => {
  try {
    const cred = await signInWithPopup(auth, googleProvider);

    const user = cred.user;

    const data = await syncUserWithBackend("google", {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL || "",
      provider: "google.com",
    });

    setProfile(data);

    return data;
  } catch (error) {
    console.log("Google Login Error:", error.code);
    console.log(error.message);
    throw error;
  }
};


// const loginWithGoogle = async () => {
//   const cred = await signInWithPopup(auth, googleProvider);

//   const user = cred.user;

//   const data = await syncUserWithBackend("google", {
//     uid: user.uid,
//     name: user.displayName,
//     email: user.email,
//     photoURL: user.photoURL || "",
//     provider: "google.com",
//   });

//   setProfile(data);

//   return data;
// };



  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  const logout = () => signOut(auth);

  const value = {
    firebaseUser,
    profile,
    role: profile?.role,
    loading,
    register,
    login,
    loginWithGoogle,
    resetPassword,
    logout,
    refreshProfile: loadProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used within an AuthProvider");
  return ctx;
};
