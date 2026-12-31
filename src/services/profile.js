import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../config/firebase.js";

const FALLBACK_IMAGE = "/avatar.svg";

export async function fetchProfile() {
  const snapshot = await getDoc(doc(getFirestore(app), "user", import.meta.env.VITE_USER_ID));
  if (!snapshot.exists()) throw new Error("No user document with that id");

  const data = snapshot.data();
  const name = data?.displayName;
  const title = data?.displayTitle;
  const cv = data?.curriculumVitae;
  const image = data?.displayImg ?? FALLBACK_IMAGE;

  if (!name || !title || !image || !cv) {
    console.warn("Missing name, title, cv, or image. Fields in your document:", Object.keys(data));
  }

  return { name, title, cv, image, socialApps: data.socialApps ?? {} };
}
