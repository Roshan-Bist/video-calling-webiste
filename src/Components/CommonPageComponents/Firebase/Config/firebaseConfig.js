import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {

    apiKey: "AIzaSyC3_SBVMzs5SfFG-wpEwYIw1Ie8FmURHls",

    authDomain: "funtastic-eventss.firebaseapp.com",

    projectId: "funtastic-eventss",

    storageBucket: "funtastic-eventss.appspot.com",

    messagingSenderId: "477805638034",

    appId: "1:477805638034:web:62b23a14a5dc1058f2914b",

    measurementId: "G-8F0EEJD24N"

};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider=new GoogleAuthProvider();