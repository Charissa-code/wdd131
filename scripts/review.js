//initialize display elements
const reviewsDisplay = document.querySelector(".reviews");

//get the stored value in localStorage
let numReviews = Number(localStorage.getItem("reviews-ls"));

//increment the number of reviews
numReviews++;

//save the new number of reviews
localStorage.setItem("reviews-ls", numReviews);

//display the number of reviews
reviewsDisplay.textContent = numReviews;




