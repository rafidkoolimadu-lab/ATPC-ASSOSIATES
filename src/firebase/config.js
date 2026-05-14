import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyMockKeyForDevelopmentPurposesOnly",
  authDomain: "ecosip-cups-mock.firebaseapp.com",
  projectId: "ecosip-cups-mock",
  storageBucket: "ecosip-cups-mock.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:mockid1234567890",
  measurementId: "G-MOCKID123"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
