/*====================================
STUDENT DASHBOARD
====================================*/

const applicationButton =
document.getElementById("applicationButton");

if(applicationButton){

const loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href="login.html";

}

const application =
JSON.parse(

localStorage.getItem("application_" + loggedInUser.email)

);

if(!application){

applicationButton.innerHTML = "Start Application";

applicationButton.href = "bursary-application-step1.html";

}

else if(application.submitted === true){

window.location.href = "application-submitted.html";

}

else{

applicationButton.innerHTML = "Continue Application";

applicationButton.href = "bursary-application-step1.html";

}

}