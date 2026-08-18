import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBqggad-njsNC4jJPbTgmevPnfLJazGD5E",
    authDomain: "umkhanyakude-bursary.firebaseapp.com",
    projectId: "umkhanyakude-bursary",
    storageBucket: "umkhanyakude-bursary.firebasestorage.app",
    messagingSenderId: "397350224558",
    appId: "1:397350224558:web:115c9a1ef27d3765fae33f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);