import { initializeApp } from 'firebase/app';

import {
  getAuth,
  GoogleAuthProvider,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBothaevIsY6fI2IWo4634AS67PBQwsaDo",

  authDomain: "nyaya-ai-ceb91.firebaseapp.com",

  projectId: "nyaya-ai-ceb91",

  storageBucket: "nyaya-ai-ceb91.firebasestorage.app",

  messagingSenderId: "576374338978",

  appId: "1:576374338978:web:1e3fc08fefae4fcdf66efb",
  measurementId: "G-Z2M2SW3C9E",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();