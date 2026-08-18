/*====================================
STEP 2
====================================*/

const universities = [

"Cape Peninsula University of Technology",

"Central University of Technology",

"Durban University of Technology",

"Mangosuthu University of Technology",

"Nelson Mandela University",

"North-West University",

"Rhodes University",

"Sefako Makgatho Health Sciences University",

"Sol Plaatje University",

"Stellenbosch University",

"Tshwane University of Technology",

"University of Cape Town",

"University of Fort Hare",

"University of Johannesburg",

"University of KwaZulu-Natal",

"University of Limpopo",

"University of Mpumalanga",

"University of Pretoria",

"University of South Africa (UNISA)",

"University of the Free State",

"University of the Western Cape",

"University of Venda",

"University of the Witwatersrand",

"University of Zululand",

"Walter Sisulu University"

];

const tvetColleges = [

"Boland TVET College",

"Buffalo City TVET College",

"Capricorn TVET College",

"Central Johannesburg TVET College",

"Coastal KZN TVET College",

"College of Cape Town",

"Ehlanzeni TVET College",

"Ekurhuleni East TVET College",

"Ekurhuleni West TVET College",

"Elangeni TVET College",

"Esayidi TVET College",

"False Bay TVET College",

"Flavius Mareka TVET College",

"Gert Sibande TVET College",

"Goldfields TVET College",

"Ikhala TVET College",

"King Hintsa TVET College",

"King Sabata Dalindyebo TVET College",

"Lephalale TVET College",

"Letaba TVET College",

"Majuba TVET College",

"Maluti TVET College",

"Mnambithi TVET College",

"Mopani South East TVET College",

"Msunduzi TVET College",

"Mthashana TVET College",

"Nkangala TVET College",

"Northlink TVET College",

"Northern Cape Rural TVET College",

"Orbit TVET College",

"Port Elizabeth TVET College",

"Sedibeng TVET College",

"South Cape TVET College",

"South West Gauteng TVET College",

"Thekwini TVET College",

"Tshwane North TVET College",

"Tshwane South TVET College",

"Umgungundlovu TVET College",

"Umfolozi TVET College",

"Vhembe TVET College",

"Waterberg TVET College",

"West Coast TVET College",

"Western TVET College"

];
const qualifications = {

"Education":[
"Bachelor of Education (Foundation Phase)",
"Bachelor of Education (Intermediate Phase)",
"Bachelor of Education (Senior Phase & FET)",
"Diploma in Education",
"Higher Certificate in Education",
"Postgraduate Certificate in Education (PGCE)"
],

"Health Sciences":[
"Medicine (MBChB)",
"Nursing",
"Pharmacy",
"Dentistry",
"Radiography",
"Physiotherapy",
"Occupational Therapy",
"Environmental Health",
"Emergency Medical Care"
],

"Engineering":[
"Civil Engineering",
"Mechanical Engineering",
"Electrical Engineering",
"Chemical Engineering",
"Industrial Engineering",
"Mining Engineering",
"Mechatronics Engineering"
],

"Information Technology":[
"Computer Science",
"Information Technology",
"Software Engineering",
"Information Systems",
"Cyber Security",
"Data Science"
],

"Business & Commerce":[
"Accounting",
"Financial Accounting",
"Business Management",
"Economics",
"Marketing",
"Human Resource Management",
"Supply Chain Management"
],

"Agriculture":[
"Agricultural Management",
"Crop Production",
"Animal Production",
"Agricultural Economics"
],

"Law":[
"Bachelor of Laws (LLB)",
"Paralegal Studies",
"Criminal Justice"
],

"Science":[
"Mathematics",
"Physics",
"Chemistry",
"Biochemistry",
"Microbiology",
"Environmental Science",
"Geology"
],

"Arts & Humanities":[
"Psychology",
"Sociology",
"History",
"Languages",
"Political Science",
"Philosophy"
],

"Hospitality & Tourism":[
"Hospitality Management",
"Tourism Management",
"Culinary Arts",
"Event Management"
],

"Public Management":[
"Public Administration",
"Public Management",
"Local Government Management"
],

"Social Work":[
"Social Work",
"Community Development",
"Youth Development"
]

};

const institutionType =
document.getElementById("institutionType");

const institution =
document.getElementById("institution");

const qualificationCategory =
document.getElementById("qualificationCategory");

const qualification =
document.getElementById("qualification");
/*====================================
LOAD INSTITUTIONS
====================================*/

function loadInstitutions(){

if(!institutionType || !institution) return;

institution.innerHTML =
'<option value="">Select Institution</option>';

let list = [];

if(institutionType.value === "University"){

list = universities;

}
else if(institutionType.value === "TVET College"){

list = tvetColleges;

}

list.sort();

list.forEach(function(name){

const option =
document.createElement("option");

option.value = name;
option.textContent = name;

institution.appendChild(option);

});

}

if(institutionType){

institutionType.addEventListener(

"change",

loadInstitutions

);

}

/*====================================
LOAD QUALIFICATIONS
====================================*/

function loadQualifications(){

if(!qualificationCategory || !qualification) return;

qualification.innerHTML =
'<option value="">Select Qualification</option>';

const list =
qualifications[qualificationCategory.value] || [];

list.sort();

list.forEach(function(course){

const option =
document.createElement("option");

option.value = course;
option.textContent = course;

qualification.appendChild(option);

});

}

if(qualificationCategory){

qualificationCategory.addEventListener(

"change",

loadQualifications

);

}
/*====================================
STEP 2 SAVE & CONTINUE
====================================*/

const step2Form =
document.getElementById("step2Form");

if(step2Form){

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

/* Load saved data */

institutionType.value =
application.institutionType || "";

loadInstitutions();

institution.value =
application.institution || "";

qualificationCategory.value =
application.qualificationCategory || "";

loadQualifications();

qualification.value =
application.qualification || "";

document.getElementById("studentNumber").value =
application.studentNumber || "";

document.getElementById("yearOfStudy").value =
application.yearOfStudy || "";

/* Save */

step2Form.addEventListener("submit",function(e){

e.preventDefault();

application.institutionType =
institutionType.value;

application.institution =
institution.value;

application.qualificationCategory =
qualificationCategory.value;

application.qualification =
qualification.value;

application.studentNumber =
document.getElementById("studentNumber").value;

application.yearOfStudy =
document.getElementById("yearOfStudy").value;

application.currentStep = 2;

localStorage.setItem(

"application_" + loggedInUser.email,

JSON.stringify(application)

);

window.location.href =
"bursary-application-step3.html";

});

}