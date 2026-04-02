import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./config";

export async function loginUser(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, "users", credential.user.uid));

  return {
    user: credential.user,
    profile: userDoc.exists() ? userDoc.data() : null,
  };
}

export async function logoutUser() {
  await signOut(auth);
}

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback({ user: null, profile: null, loading: false });
      return;
    }

    const userDoc = await getDoc(doc(db, "users", user.uid));
    callback({
      user,
      profile: userDoc.exists() ? userDoc.data() : null,
      loading: false,
    });
  });
}
