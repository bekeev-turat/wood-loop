import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { en, ru } = req.body;
    await addDoc(collection(db, "words"), { en, ru, createdAt: Date.now() });
    return res.status(200).json({ message: "Word added!" });
  }

  if (req.method === "GET") {
    const snapshot = await getDocs(collection(db, "words"));
    const words = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return res.status(200).json(words);
  }

  res.status(405).end();
}
