/*====================================
MY PROFILE
====================================*/

const loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

if(!loggedInUser){

window.location.href = "login.html";

}

const users =
JSON.parse(localStorage.getItem("users")) || [];

const userIndex =
users.findIndex(function(user){

return user.email === loggedInUser.email;

});

if(userIndex === -1){

window.location.href = "login.html";

}

/*====================================
LOAD PROFILE
====================================*/

const user = users[userIndex];

document.getElementById("fullName").value =
user.fullName || "";

document.getElementById("idNumber").value =
user.idNumber || "";

document.getElementById("email").value =
user.email || "";

document.getElementById("cellphone").value =
user.cellphone || "";


/*====================================
UPDATE PROFILE
====================================*/

const profileForm =
document.getElementById("profileForm");

profileForm.addEventListener("submit",function(e){

e.preventDefault();

const newEmail =
document.getElementById("email")
.value
.trim()
.toLowerCase();

const newCellphone =
document.getElementById("cellphone")
.value
.trim();

const success =
document.getElementById("profileSuccess");

const error =
document.getElementById("profileError");

const errorText =
document.getElementById("profileErrorText");

success.style.display = "none";
error.style.display = "none";


/*====================================
CHECK EMAIL
====================================*/

const emailExists =
users.some(function(existingUser,index){

return index !== userIndex &&
existingUser.email === newEmail;

});

if(emailExists){

errorText.innerHTML =
"❌ Email Address already exists.";

error.style.display = "block";

setTimeout(function(){

error.style.display = "none";

},2000);

return;

}


/*====================================
CHECK CELLPHONE
====================================*/

const cellphoneExists =
users.some(function(existingUser,index){

return index !== userIndex &&
existingUser.cellphone === newCellphone;

});

if(cellphoneExists){

errorText.innerHTML =
"❌ Cellphone Number already exists.";

error.style.display = "block";

setTimeout(function(){

error.style.display = "none";

},2000);

return;

}


 /*====================================*
 *SAVE CHANGES*
 *====================================*/

const oldEmail =
loggedInUser.email;

users[userIndex].email =
newEmail;

users[userIndex].cellphone =
newCellphone;

localStorage.setItem(
"users",
JSON.stringify(users)
);


/*====================================*
*UPDATE APPLICATION*
*====================================*/

if(oldEmail !== newEmail){

const oldApplicationKey =
"application_" + oldEmail;

const newApplicationKey =
"application_" + newEmail;

const application =
localStorage.getItem(oldApplicationKey);

if(application){

localStorage.setItem(
newApplicationKey,
application
);

localStorage.removeItem(
oldApplicationKey
);

}

}


/*====================================*
*UPDATE LOGIN SESSION*
*====================================*/

loggedInUser.email =
newEmail;

localStorage.setItem(
"loggedInUser",
JSON.stringify(loggedInUser)
);


/*====================================
SUCCESS MESSAGE
====================================*/

success.style.display = "block";

setTimeout(function(){

success.style.display = "none";

},4000);

});