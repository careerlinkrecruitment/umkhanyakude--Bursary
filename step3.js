/*====================================
STEP 3
====================================*/

const step3Form =
document.getElementById("step3Form");

if(step3Form){

const loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href="login.html";

}

let application =
JSON.parse(

localStorage.getItem(

"application_" + loggedInUser.email

)

);

if(!application){

window.location.href=
"bursary-application-step1.html";

}

/*==========================
LOAD SAVED DATA
==========================*/

document.getElementById("declaration").checked =
application.declaration || false;

/*==========================
SAVE & CONTINUE
==========================*/

step3Form.addEventListener("submit",function(e){

e.preventDefault();

application.declaration =
document.getElementById("declaration").checked;

application.currentStep = 3;

localStorage.setItem(

"application_" + loggedInUser.email,

JSON.stringify(application)

);

window.location.href =
"bursary-application-step4.html";

});

}