import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByEVg2540BZ6Vz2fFeDKpko3ZZVqCROMc",
  authDomain: "lostfound-23d8c.firebaseapp.com",
  projectId: "lostfound-23d8c",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };