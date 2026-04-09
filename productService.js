import { db } from "../config/firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const productCollection = collection(db, "products");

// ✅ Get products
export const getProducts = async () => {
  const data = await getDocs(productCollection);
  return data.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  }));
};

// ✅ Add product
export const addProduct = async (product) => {
  await addDoc(productCollection, product);
};

// ✅ Delete product
export const deleteProduct = async (id) => {
  const productDoc = doc(db, "products", id);
  await deleteDoc(productDoc);
};

// ✅ Update product
export const updateProduct = async (id, updatedData) => {
  const productDoc = doc(db, "products", id);
  await updateDoc(productDoc, updatedData);
};