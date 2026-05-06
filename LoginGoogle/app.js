// 🔥 Configuração do Firebase (substitua pelos seus dados do Firebase)
const firebaseConfig = {
    apiKey: "AIzaSyAfDFaQ9CczQLpAh-Gk1H8bbxi-bjQ_VpA",
    authDomain: "Login.firebaseapp.com",
    projectId: "Login",
    storageBucket: "Login.appspot.com",
    messagingSenderId: "SEU_ID",
    appId: "SUA_APP_ID"
};
// 798711957218-vum1aq997vhoegc1puta56to1pqtnela.apps.googleusercontent.com
// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Selecionando elementos
const loginGoogleBtn = document.getElementById("login-google");
const logoutBtn = document.getElementById("logout");
const userInfo = document.getElementById("user-info");

// Login com Google
loginGoogleBtn.addEventListener("click", () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then(result => {
            const user = result.user;
            userInfo.innerHTML = `Bem-vindo, ${user.displayName} <br> <img src="${user.photoURL}" width="50"/>`;
            loginGoogleBtn.style.display = "none";
            logoutBtn.style.display = "block";
        })
        .catch(error => console.error("Erro no login: ", error));
});

// Logout
logoutBtn.addEventListener("click", () => {
    auth.signOut().then(() => {
        userInfo.innerHTML = "";
        loginGoogleBtn.style.display = "block";
        logoutBtn.style.display = "none";
    }).catch(error => console.error("Erro no logout: ", error));
});
