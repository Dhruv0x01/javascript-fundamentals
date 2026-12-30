function getRandomColor(){
    const char = "0123456789ABCDEF";
    let color = "#";
    for(let i=0; i<6; i++){
        let index = Math.floor(Math.random()*char.length);
        color += char[index];
    }
    return color;
}

const cards = document.querySelectorAll(".color-box");
const generateBtn = document.getElementById("generateBtn");
cards.forEach(card =>{
    const lockBtn = card.querySelector(".lock");
    const icon = lockBtn.querySelector("i");
    const hextText = card.querySelector(".hex");

    lockBtn.addEventListener("click", () => {
        card.classList.toggle("locked");
        icon.classList.toggle("fa-lock-open");
        icon.classList.toggle("fa-lock");
    });
});

generateBtn.addEventListener("click", event => {
    cards.forEach(card => {

        // to search for the class color inside this specific card we are at thats why we use card.querySelector()
        const colorArea = card.querySelector(".color"); 
        const hexText = card.querySelector(".hex");
        hexText.addEventListener("click", event =>{
            navigator.clipboard.writeText(hexText.textContent)
        });

        if(card.classList.contains("locked")){
            return;
        }

        const color = getRandomColor();
        colorArea.style.backgroundColor = color;
        hexText.textContent = color;

        
    });
});