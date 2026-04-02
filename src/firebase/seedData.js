import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./config";
import { generateSKU } from "../utils/skuGenerator";
import { getInventoryCount, seedSampleItems } from "./firestore";

const defaultRates = {
  goldRate: 6200,
  realDiamondRate: 50000,
  cvdDiamondRate: 20000,
  makingCharges: 10,
  taxPercentage: 3,
};

async function ensureUser({ email, password, username, role }) {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", credential.user.uid), {
      uid: credential.user.uid,
      username,
      email,
      role,
      createdAt: new Date(),
    });
    return credential.user.uid;
  } catch (error) {
    if (error.code !== "auth/email-already-in-use") throw error;
    return null;
  }
}

export async function seedDatabase() {
  await ensureUser({
    email: "admin@jewelqr.com",
    password: "admin123",
    username: "Admin",
    role: "admin",
  });

  const adminCredential = await signInWithEmailAndPassword(auth, "admin@jewelqr.com", "admin123");
  await setDoc(
    doc(db, "users", adminCredential.user.uid),
    {
      uid: adminCredential.user.uid,
      username: "Admin",
      email: "admin@jewelqr.com",
      role: "admin",
      createdAt: new Date(),
    },
    { merge: true },
  );

  const ratesRef = doc(db, "rates", "current");
  const ratesSnapshot = await getDoc(ratesRef);
  if (!ratesSnapshot.exists()) {
    await setDoc(ratesRef, {
      ...defaultRates,
      lastUpdated: new Date(),
      updatedBy: adminCredential.user.uid,
    });
  }

  await ensureUser({
    email: "staff@jewelqr.com",
    password: "staff123",
    username: "Staff",
    role: "staff",
  });

  const staffCredential = await signInWithEmailAndPassword(auth, "staff@jewelqr.com", "staff123");
  await setDoc(
    doc(db, "users", staffCredential.user.uid),
    {
      uid: staffCredential.user.uid,
      username: "Staff",
      email: "staff@jewelqr.com",
      role: "staff",
      createdAt: new Date(),
    },
    { merge: true },
  );

  const existingCount = await getInventoryCount();
  if (existingCount === 0) {
    const sampleStaffId = staffCredential.user.uid;
    const firstSku = generateSKU(0);
    const secondSku = generateSKU(1);
    const thirdSku = generateSKU(2);

    const samples = [
      {
        sku: firstSku,
        category: "Gold Ring",
        goldPurity: "22K",
        goldWeight: 5.2,
        hasDiamond: true,
        diamonds: [{ type: "Round", source: "Real", caratWeight: 0.4 }],
        createdBy: sampleStaffId,
        qrData: JSON.stringify({
          sku: firstSku,
          cat: "Gold Ring",
          purity: "22K",
          wt: 5.2,
          diamonds: [{ type: "Round", src: "Real", ct: 0.4 }],
        }),
      },
      {
        sku: secondSku,
        category: "Gold Necklace",
        goldPurity: "24K",
        goldWeight: 18,
        hasDiamond: false,
        diamonds: [],
        createdBy: sampleStaffId,
        qrData: JSON.stringify({
          sku: secondSku,
          cat: "Gold Necklace",
          purity: "24K",
          wt: 18,
          diamonds: [],
        }),
      },
      {
        sku: thirdSku,
        category: "Gold Earrings",
        goldPurity: "18K",
        goldWeight: 3.4,
        hasDiamond: true,
        diamonds: [{ type: "Pear", source: "CVD", caratWeight: 0.8 }],
        createdBy: sampleStaffId,
        qrData: JSON.stringify({
          sku: thirdSku,
          cat: "Gold Earrings",
          purity: "18K",
          wt: 3.4,
          diamonds: [{ type: "Pear", src: "CVD", ct: 0.8 }],
        }),
      },
    ];

    await seedSampleItems(samples);
  }

  await signOut(auth).catch(() => null);
}
