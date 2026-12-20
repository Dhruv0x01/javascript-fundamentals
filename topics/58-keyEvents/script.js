// eventListener = Listen for specific events to create interactive web pages
//                 event: keydown, keyup
//                 document.addEventListener(event, callback);


/*
// No html needed
// Example 1: Result in console log where you simply click buttons 

document.addEventListener("keydown", event => {
    console.log(`Key down = ${event.key}`);
})

document.addEventListener("keyup", event => {
    console.log(`Key up = ${event.key}`);
})
*/


//Html needed: div for myBox
/*
// Example 2: Modifying html element 
const myBox = document.getElementById("myBox");

// When pressing key down, we will change the content of myBox
document.addEventListener("keydown", event => {
    myBox.textContent = "👿";
    myBox.style.backgroundColor = "black";
})


// When coming out of the press which is keyup, changing content
document.addEventListener("keyup", event => {
    myBox.textContent = "🥰";
    myBox.style.backgroundColor = "lightgreen";
})
*/

// Example 3: Move the element using arrow key

const myBox = document.getElementById("myBox");
const moveAmount = 25;

let x = 0;
let y = 0;

    document.addEventListener("keydown", event => {
    myBox.textContent = "👿";
    myBox.style.backgroundColor = "black";
})
    document.addEventListener("keyup", event => {
    myBox.textContent = "🥰";
    myBox.style.backgroundColor = "lightgreen";
})

document.addEventListener("keydown", event => {
    //console.log(event.key);
    if(event.key.startsWith("Arrow")){

        event.preventDefault(); // When the element goes outside the range of our view, it disappears we dont scroll with it, but yes it stays

        
        switch(event.key){
            case "ArrowUp":
                y -= moveAmount;
                break;
            
            case "ArrowDown":
                y += moveAmount;
                break;
            
            case "ArrowRight":
                x += moveAmount;
                break;
            
            case "ArrowLeft":
                x -= moveAmount;
                break;
        }

        myBox.style.top = `${y}px`;
        myBox.style.left = `${x}px`;
    }
})