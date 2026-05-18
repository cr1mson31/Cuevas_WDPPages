// One Dimensional Array
let fruits = ["Apple", "Banana", "Orange", "Mango"];

// Display fruits
function displayFruits() {

    let list = document.getElementById("fruitList");

    list.innerHTML = "";

    for(let i = 0; i < fruits.length; i++) {

        let li = document.createElement("li");
        li.textContent = fruits[i];
        list.appendChild(li);
    }
}

// Add fruit
function addFruit() {

    let input = document.getElementById("fruitInput").value;

    if(input !== "") {
        fruits.push(input);
        displayFruits();

        document.getElementById("fruitInput").value = "";
    }
}

// Remove last fruit
function removeFruit() {

    fruits.pop();
    displayFruits();
}

// Initial display
 displayFruits();