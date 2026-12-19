// ============================================================
//  DENTACORE SYSTEMS — DEMO CONFIGURATION
// ============================================================
// This portfolio copy runs in DEMO MODE only.
//   * No Firebase project is configured.
//   * Nothing is ever read from or written to Firestore.
//   * No emails are sent (EmailJS is never initialised).
//   * Bookings and messages live in the browser's localStorage.
//
// Every value below is a placeholder. Replace them with your own
// credentials only if you fork this for a real deployment.

const DEMO_MODE = true;

const firebaseConfig = {
  apiKey:            "YOUR_FIREBASE_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

// EmailJS placeholders — demo mode never sends email.
const EMAILJS_CONFIG = {
  publicKey:  "YOUR_EMAILJS_PUBLIC_KEY",
  serviceId:  "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID"
};

// ============================================================
//  DEMO ADMIN PASSWORD
//  NOTE: This is client-side only and is NOT real security.
//  Anyone who can open this page can read this value. It exists
//  only so the demo dashboard can be opened without Firebase Auth.
// ============================================================
const ADMIN_PASSWORD = "demo123";
