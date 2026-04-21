// 🔥 IMPORTS (Firebase v12 CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";


// 🔑 TU CONFIG REAL (YA INCLUIDA)
const firebaseConfig = {
  apiKey: "AIzaSyDPbpbGsYu1TIq9Juzf3OSQYHG0jIiPpjk",
  authDomain: "uberfy-e4cda.firebaseapp.com",
  projectId: "uberfy-e4cda",
  storageBucket: "uberfy-e4cda.firebasestorage.app",
  messagingSenderId: "81296473241",
  appId: "1:81296473241:web:cf06434a16d90dc8a20c08",
  measurementId: "G-LT06Z77ZV0"
};


// 🚀 INICIALIZACIÓN
const app = initializeApp(firebaseConfig);

// 📊 ANALYTICS (LO QUE QUERÍAS AGREGAR)
const analytics = getAnalytics(app);


// 🔐 AUTH
const auth = getAuth(app);

// 💾 DATABASE
const db = getFirestore(app);


// ==============================
// 🔐 FUNCIONES GLOBALES
// ==============================

// REGISTRO
window.register = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Usuario creado 🚀");
    } catch (e) {
        alert(e.message);
    }
};

// LOGIN
window.login = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Bienvenido 🚗");
    } catch (e) {
        alert(e.message);
    }
};

// GUARDAR VIAJE
window.guardarViaje = async () => {
    const user = auth.currentUser;

    if (!user) {
        alert("Debes iniciar sesión");
        return;
    }

    try {
        await addDoc(collection(db, "viajes"), {
            usuario: user.email,
            fecha: new Date(),
            estado: "activo"
        });

        alert("Viaje guardado 🚗");
    } catch (e) {
        console.error(e);
    }
};