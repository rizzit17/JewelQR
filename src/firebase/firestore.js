import {
  addDoc,
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export function listenToRates(callback) {
  return onSnapshot(doc(db, "rates", "current"), (snapshot) => {
    callback(snapshot.exists() ? snapshot.data() : null);
  });
}

export async function getRates() {
  const snapshot = await getDoc(doc(db, "rates", "current"));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function updateRates(data, userId) {
  await setDoc(
    doc(db, "rates", "current"),
    {
      ...data,
      lastUpdated: serverTimestamp(),
      updatedBy: userId,
    },
    { merge: true },
  );
}

export async function getInventoryCount() {
  const snapshot = await getCountFromServer(collection(db, "jewelryItems"));
  return snapshot.data().count;
}

export async function createJewelryItem(item) {
  return addDoc(collection(db, "jewelryItems"), {
    ...item,
    createdAt: serverTimestamp(),
  });
}

export async function getRecentInventory(last = 10) {
  const snapshot = await getDocs(
    query(collection(db, "jewelryItems"), orderBy("createdAt", "desc"), limit(last)),
  );

  return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }));
}

export function listenToInventory(callback, queryOptions = {}) {
  const constraints = [orderBy("createdAt", "desc")];

  if (queryOptions.createdBy) {
    constraints.unshift(where("createdBy", "==", queryOptions.createdBy));
  }

  if (queryOptions.limitCount) {
    constraints.push(limit(queryOptions.limitCount));
  }

  return onSnapshot(query(collection(db, "jewelryItems"), ...constraints), (snapshot) => {
    callback(snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() })));
  });
}

export async function findItemBySku(sku) {
  const snapshot = await getDocs(query(collection(db, "jewelryItems"), where("sku", "==", sku), limit(1)));
  return snapshot.docs[0] ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } : null;
}

export async function seedSampleItems(items) {
  for (const item of items) {
    await addDoc(collection(db, "jewelryItems"), {
      ...item,
      createdAt: serverTimestamp(),
    });
  }
}
