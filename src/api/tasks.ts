import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

import { db } from "../firebase";

const tasksCollection = collection(db, "tasks");

/* ================================
   📡 REAL-TIME TASK LISTENER
   - Subscribes to Firestore changes
   - Automatically updates UI
================================ */
export const subscribeToTasks = (callback: (tasks: any[]) => void) => {
  return onSnapshot(tasksCollection, (snapshot) => {
    const tasks = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    callback(tasks);
  });
};

/* ================================
   ➕ ADD TASK
================================ */
export const addTask = async (title: string) => {
  await addDoc(tasksCollection, {
    title,
    completed: false
  });
};

/* ================================
   🔁 TOGGLE TASK
================================ */
export const toggleTask = async (id: string, completed: boolean) => {
  const ref = doc(db, "tasks", id);
  await updateDoc(ref, { completed });
};

/* ================================
   ✏️ EDIT TASK
================================ */
export const editTask = async (id: string, newTitle: string) => {
  const ref = doc(db, "tasks", id);
  await updateDoc(ref, { title: newTitle });
};

/* ================================
   🗑 DELETE TASK
================================ */
export const deleteTask = async (id: string) => {
  const ref = doc(db, "tasks", id);
  await deleteDoc(ref);
};