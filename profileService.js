import { db } from "../config/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth } from "../config/firebase";

// ✅ Save Profile
export const saveProfile = async (data) => {
  const user = auth.currentUser;

  await setDoc(doc(db, "users", user.uid), data);
};

// ✅ Get Profile
export const getProfile = async () => {
  const user = auth.currentUser;

  const docRef = doc(db, "users", user.uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    return null;
  }
};