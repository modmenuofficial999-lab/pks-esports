// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDw2jWpR-45NVF2plPyRcClXSGGjaA4bkQ",
  authDomain: "pks-esports.firebaseapp.com",
  databaseURL: "https://pks-esports-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pks-esports",
  storageBucket: "pks-esports.firebasestorage.app",
  messagingSenderId: "485814526294",
  appId: "1:485814526294:web:e798fc5b3a64273233b6f7"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// USER FUNCTIONS
function register(){
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  auth.createUserWithEmailAndPassword(email, password)
    .then((cred)=>{
      db.ref('users/'+cred.user.uid).set({email: email, wallet: 0, frozen: 0});
      alert('Registered');
    }).catch(e=>alert(e.message));
}

function login(){
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  auth.signInWithEmailAndPassword(email, password)
    .then(()=>alert('Logged in'))
    .catch(e=>alert(e.message));
}

// ADMIN LOGIN
function adminLogin(){
  const email = document.getElementById('admin-email').value;
  const password = document.getElementById('admin-password').value;
  auth.signInWithEmailAndPassword(email, password)
    .then((user)=>{
      if(user.user.email !== "pkbossofficial999@gmail.com") alert('Not Admin');
      else alert('Admin Logged In');
    })
    .catch(e=>alert(e.message));
}

// Tournament & Wallet logic will load dynamically here