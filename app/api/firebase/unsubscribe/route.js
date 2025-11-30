import { NextResponse } from "next/server";
import admin from "firebase-admin";

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: "porsenigama-2025",
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });
  } catch (error) {
    console.error("Firebase admin initialization error", error);
  }
}

export async function POST(request) {
  try {
    const { token, topic } = await request.json();

    if (!token || !topic) {
      return NextResponse.json(
        { success: false, error: "Token and topic are required" },
        { status: 400 },
      );
    }

    // Unsubscribe from topic
    const response = await admin.messaging().unsubscribeFromTopic([token], topic);

    if (response.successCount > 0) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, error: "Failed to unsubscribe" }, { status: 500 });
    }
  } catch (error) {
    console.error("Error unsubscribing from topic:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
