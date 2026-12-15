const firebaseConfig = {
  apiKey: "AIzaSyCRvjJn5wvojunc_TwEZJJHClgnUx7Jwlo",
  authDomain: "haamimshop.firebaseapp.com",
  projectId: "haamimshop",
  storageBucket: "haamimshop.firebasestorage.app",
  messagingSenderId: "777200474183",
  appId: "1:777200474183:web:102b56a0044c1d6ff63962",
  measurementId: "G-XKKCBTNEBW"
};

firebase.initializeApp(firebaseConfig);
window.haamimFirebase = {
  auth: firebase.auth(),
  db: firebase.firestore(),
  storage: firebase.storage(),
  adminEmail: "arroton52@gmail.com"
};
