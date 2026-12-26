// NodeList = Static collection of HTML elements by (id, class, element)
//            An id should be unique on a page, so we normally group elements by class
//            Can be created using querySelectorAll()
//            Similar to an array, but no (map, filter, reduce)
//            They have forEach() method
//            NodeList won't update automatically to reflect changes as its static
//            If you were to remove elements from the DOM, and it's within nodelist 
// then you have to separately remove the element from the nodelist as well

let buttons = document.querySelectorAll(".myBtns"); // or write "button" to select all buttons 

console.log(buttons);

// Add HTML/CSS properties
// We are iterating through all of the buttons of this nodeList using forEach method
// So it applies the changes to all the buttons

let cnt = 1;
buttons.forEach(button => {
    button.style.backgroundColor = "green";
    button.textContent = `Button ${cnt}`;
    cnt++;
    button.textContent += "🥶";
});

// Click event listener
// This way we added a event listener to each button
buttons.forEach(button => {
    button.addEventListener("click", event => {
        button.textContent = "😈";
        button.style.backgroundColor = "tomato";
    });
});

// Mouseover + Mouseout event listener

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.style.transform = "scale(1.1)";
        event.target.style.transition = "transform 0.5s ease"

        if(event.target.textContent != "😈"){
            event.target.style.backgroundColor = "hsl(103, 79%, 59%)";
        }
        
    });

    button.addEventListener("mouseout", event => {
        event.target.style.transform = "scale(1)";
        event.target.style.transition = "transform 0.5s ease";

        if(event.target.textContent != "😈"){
            event.target.style.backgroundColor = "green";
        }
        
    });
});


// To add an Element to the Node List

// Step 1: Create the element first
const newBtn = document.createElement("button"); 

// Step 2: Add any necessary attributes and properties
newBtn.classList = "myBtns"; // classList and not class
newBtn.textContent = "Special Button 🎃";
newBtn.style.size = "5rem";
newBtn.style.backgroundColor = "purple";
newBtn.style.color = "yellow";

// Step 3: Append this element to DOM
// Parent element of this element gonna be the body of the document
document.body.appendChild(newBtn);

// We have five elements in our DOM, but in node list we only have 4 elements(button1 to button4), the special button is not yet added to the nodelist,
// even though we added it to our DOM

// Manually adding special Button to our nodeList (updating our nodelist again by simply using querySelectorAll again)
buttons = document.querySelectorAll(".myBtns");
// We reassigned the buttons nodeList to select all elements with class myBtns

console.log(buttons);





// Remove an element by clicking on it

buttons.forEach(button =>{
    button.addEventListener("click", event =>{
        event.target.remove();
        //console.log(buttons); // We can see that its not updating currently and showing 5 only, so to update reassign nodeList
        buttons = document.querySelectorAll(".myBtns");
        console.log(buttons);
    })
});
