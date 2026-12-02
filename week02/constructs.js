const DAYS = 6;
const LIMIT = 30;
let studentReport = [11, 42, 33, 64, 29, 37, 44];

//for ARRAYS
for (let i = 0; i < studentReport.length; i++) { //curly bracket instead of ;
  if (studentReport[i] < LIMIT) { //curly bracket instead of ;
    console.log(studentReport[i]); //; here
  } // if statement closing curly bracket
} // for loop closing curly bracket

//count until
let i = 0;  //to get i into the loop
while (i < studentReport.length) {  //must check the array length
  if (studentReport[i] < LIMIT) {
  console.log(studentReport[i]);
  }
i++; // don't forget that you are counting through the array one at a time so i++ goes after the code block.
}

//for ARRAYS
studentReport.forEach(function (item) {
  if (item < LIMIT) {
    console.log(item);
  }
});

//for OBJECTS iterates through KEYS
for (let i in studentReport) {
  if (studentReport[i] < LIMIT) {
    console.log(studentReport[i]);
  }
}

//for ARRAYS iterates through VALUES
for (const item of studentReport) {
  if (item < LIMIT) {
    console.log(item);
  }
}

// SWITCH 

const numberOfDays = 6; // variable days in future setting
const options = { weekday: "long" }; // Intl.DateTimeFormat vs. short, etc.

// BEGIN
const today = new Date();
// TODAY test output
let todaystring = new Intl.DateTimeFormat("en-US", options).format(today);
document.getElementById("today").innerHTML = `Today is <strong>${todaystring}</strong>`;

// next n days
for (let i = 1; i <= numberOfDays; i++) {
	const nextday = new Date();
	nextday.setDate(today.getDate() + i);
	let nextdaystring = new Intl.DateTimeFormat("en-US", options).format(nextday);
	const item = document.createElement("li"); // list item
	item.textContent = nextdaystring;
	document.querySelector("ul").appendChild(item);
}