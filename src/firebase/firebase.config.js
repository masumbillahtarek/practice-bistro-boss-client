// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCDaxqr3lPNszdgM45nbPL3hbtev1lLMSs",
  authDomain: "practice-bistro-boss-cli-6e000.firebaseapp.com",
  projectId: "practice-bistro-boss-cli-6e000",
  storageBucket: "practice-bistro-boss-cli-6e000.firebasestorage.app",
  messagingSenderId: "197443417919",
  appId: "1:197443417919:web:a586d9fad14ec0df47058a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth