// // import { createContext, useEffect, useState } from "react";
// // import { auth } from "../config/firebase";
// // import { onAuthStateChanged } from "firebase/auth";

// // export const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, setUser);
// //     return () => unsub();
// //   }, []);

// //   return (
// //     <AuthContext.Provider value={{ user }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }; 

// import { createContext, useEffect, useState, useContext } from "react";
// import { auth } from "../config/firebase";
// import { onAuthStateChanged } from "firebase/auth";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true); // ✅ NEW

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false); // ✅ wait until Firebase responds
//     });

//     return () => unsub();
//   }, []);

//   // ✅ Prevent app from rendering before auth check
//   if (loading) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <AuthContext.Provider value={{ user }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // ✅ custom hook (optional but useful)
// export const useAuth = () => useContext(AuthContext);

import { createContext, useEffect, useState, useContext } from "react";
import { auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ keep this

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children} {/* ❌ DON'T block here */}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);