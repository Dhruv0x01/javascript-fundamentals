// eventListener = Listen for specific events to create interactive web pages 
//                 event: click, mouseover, mouseout
//                 .addEventListener(event, callback/anonymous function/ arrow function);

const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");

// event is an object provided to us by the web browser automatically that contains information when something happens( like clicking objects )
// target is what we clicked on #myBox here



// Through callBack
/*
function changeColor(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Ouch! 🤕";
}

myBox.addEventListener("click", changeColor);

*/

// Through anonymous function
/*
myBox.addEventListener("click", function(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Ouch! 🤕";
})
*/

// Through arrow function
// Since we have a single parameter event we dont need to enclose it in parathesis(), eg: (event) => not req





/*
// This is when interacting with box directly
// event.target. 
myBox.addEventListener("click", event =>{
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Ouch! 🤕";
});


// mouseover is when you hover your cursor over something
myBox.addEventListener("mouseover", event => {
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "Don't do it 😮";
})


// mouseout is when you are outside the box
myBox.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "Click Me 😃";
})
*/


// This is when interaction is done through the button
// myBox.
myButton.addEventListener("click", event =>{
    myBox.style.backgroundColor = "tomato";
    myBox.textContent = "Ouch! 🤕";
});


// mouseover is when you hover your cursor over something
myButton.addEventListener("mouseover", event => {
    myBox.style.backgroundColor = "yellow";
    myBox.textContent = "Don't do it 😮";
})


// mouseout is when you are outside the box
myButton.addEventListener("mouseout", event => {
    myBox.style.backgroundColor = "lightgreen";
    myBox.textContent = "Click Me 😃";
})

