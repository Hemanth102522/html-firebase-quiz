"use server";

import type { QuizResult } from "@/lib/types";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

// This is a server action to fetch results from Firestore.
// For the purpose of this demo without a real Firebase setup,
// the client will use its own localStorage data.
// This file demonstrates how it would be structured in a real app.

export async function getResults(): Promise<QuizResult[]> {
  try {
    const resultsCol = collection(db, "results");
    const q = query(resultsCol, orderBy("dateTime", "desc"));
    const querySnapshot = await getDocs(q);
    
    const results = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as QuizResult[];
    
    return results;

  } catch (error) {
    console.error("Error fetching results from Firestore:", error);
    // In a real app, you might want to throw the error or return a specific error object.
    // For now, we return an empty array if Firestore isn't set up.
    return [];
  }
}
