/*====================================
LOGIN
====================================*/

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import {
    auth,
    db
} from "./firebase-config.js";

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
async function(e){

e.preventDefault();


const email =
document.getElementById("loginEmail")
.value
.trim()
.toLowerCase();

const password =
document.getElementById("loginPassword")
.value;


const loginErrorMessage =
document.getElementById("loginErrorMessage");

const loginErrorTitle =
document.getElementById("loginErrorTitle");


loginErrorMessage.style.display =
"none";


try{

/* FIREBASE LOGIN */

const result =
await signInWithEmailAndPassword(
auth,
email,
password
);

const user =
result.user;


/* SAVE CURRENT USER */

localStorage.setItem(
"loggedInUser",
JSON.stringify({

uid: user.uid,

email: user.email

})
);


/* EXISTING APPLICATION CHECK */

const application =
JSON.parse(
localStorage.getItem(
"application_" + user.email
)
);


if(
application &&
application.submitted === true
){

window.location.href =
"application-submitted.html";

}
else{

window.location.href =
"student-dashboard.html";

}


}
catch(error){

console.error(error);


if(
error.code ===
"auth/invalid-credential"
){

loginErrorTitle.innerHTML =
"❌ Incorrect Email Address or Password";

}

else if(
error.code ===
"auth/user-not-found"
){

loginErrorTitle.innerHTML =
"❌ Account not found";

}

else{

loginErrorTitle.innerHTML =
"❌ Unable to login. Please try again.";

}


loginErrorMessage.style.display =
"block";


setTimeout(function(){

loginErrorMessage.style.display =
"none";

},2000);

}

});

}