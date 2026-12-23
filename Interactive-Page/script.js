
// Selecting all four quadrants
const red = document.getElementById("red");
const blue = document.getElementById("blue");
const green = document.getElementById("green");
const yellow = document.getElementById("yellow");


// Selecting popup elements
const loginBtn = document.getElementById("loginBtn");
const popup = document.getElementById("popup");
const okayBtn = document.getElementById("okayBtn");


// Opening popup
loginBtn.addEventListener("click", function() {
    popup.style.display = "flex";
});


// Closing popup using Okay button
okayBtn.addEventListener("click", function() {
    popup.style.display = "none";
});


// Closing popup by clicking outside
popup.addEventListener("click", function(event) {

    if (event.target === popup) {
        popup.style.display = "none";
    }

});
