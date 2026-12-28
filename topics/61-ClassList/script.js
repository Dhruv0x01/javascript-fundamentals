// classList = Element property in JavaScript used to interact with an element's list of classes (CSS classes).
//             It allows you to make reusable classes for many elements across your webpage. 
// By CSS class its simply means, we create a class and added it to my Button and in css we have added properties for that said class.
// So it is basically normal class.
// add()
// remove()
// toggle(Remove if present, Add if not)
// replace(oldClass, newClass)
// contains()



const myBtn = document.getElementById("myBtn");
/*
// To add a class to an element
myBtn.classList.add("enabled");
// Now this button (myBtn) has class="enabled" in its code if we inspect it from the page.
// We appended CSS properties dynamically through making class and interacting them using classList. 




// To remove a class from an element
myBtn.classList.remove("enabled");
myBtn.classList.remove("test"); 
// We removed the test class that we had initially in the html code for that button
*/



/*
myBtn.addEventListener("click", event => {
    event.target.classList.toggle("enabled");
});
*/




/*
myBtn.addEventListener("mouseover", event => {
    event.target.classList.add("hover");
});

myBtn.addEventListener("mouseout", event => {
    event.target.classList.remove("hover");
});
*/


/*
myBtn.classList.add("enabled");
myBtn.addEventListener("click", event => {
    event.target.classList.replace("enabled", "disabled");
});
*/


/*
// If an element contains a class, contains() will return true else false.
//myBtn.classList.add("enabled");
console.log(myBtn.classList.contains("enabled"));
*/



/*
myBtn.classList.add("enabled");
myBtn.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += "🤫";
    }else{
        event.target.classList.replace("enabled", "disabled");
    }
});

// Now for h1 element
const myH1 = document.getElementById("myH1");
myH1.classList.add("enabled");
myH1.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += "🤥";
    }else{
        event.target.classList.replace("enabled", "disabled");
    }
});
*/



let buttons = document.querySelectorAll(".myButtons");
/*
buttons.forEach(button => {
    button.classList.add("enabled");
});

buttons.forEach(button => {
    button.classList.remove("enabled");
});
*/



/*
buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.classList.add("hover");
    });
});

buttons.forEach(button => {
    button.addEventListener("mouseout", event =>{
        event.target.classList.remove("hover");
    });
});
*/




/*
buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.classList.toggle("hover");
    });
});

buttons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.classList.toggle("hover");
    });
});
*/




buttons.forEach(button =>{
    button.addEventListener("click", event =>{
        if(event.target.classList.contains("disabled")){
            event.target.textContent += "😈";
        }else if(event.target.classList.contains("enabled")){
            event.target.classList.replace("enabled", "disabled");
        }else{
            event.target.classList.add("enabled");
        }
    });
});





