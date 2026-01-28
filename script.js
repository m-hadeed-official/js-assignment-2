//JS_ASSIGNMENT_3
//creating variables of each datatype
let courseName = "web dev course"; //string
let courseFee = 50; //number
let availableOnline = true ; // boolean
let enrolledPeople = 332232322n ; // bigint
let courseTutor = undefined ; //undefined
let courseContents = null; //null

// showing type of every variable in console;


console.log("type of courseName: " + (typeof courseName));
console.log("type of courseFee: " + (typeof courseFee));
console.log("type of availableOnline: " + (typeof availableOnline));
console.log("type of enrolledPeople: " + (typeof enrolledPeople));
console.log("type of courseTutor: " + (typeof courseTutor));
console.log("type of courseContents: " + (typeof courseContents));

// converting types and printing their datatypes
//string to number
let str = "600";
str=Number(str);
console.log(str + " : datatype = " + ( typeof str));

//number to string
courseFee = String(courseFee);
console.log(courseFee + " : datatype = " + ( typeof courseFee));


//string to boolean;
str=Boolean(str);
console.log(str + " : datatype = " + ( typeof str))

//CONVERTING non-numeric string into a number. expected result: NaN(not a number).
console.log(Number("WEB"))



//CONVERTING zero and on to boolean. expected result: zero = false , non-zero(positive/negative) = true .
console.log("zero to boolean :" + Boolean( 0))
console.log("one to boolean :" + Boolean( 1))
console.log("minus one to boolean :" + Boolean(  -1)) // optional