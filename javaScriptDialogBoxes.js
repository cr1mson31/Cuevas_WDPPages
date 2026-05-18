// Function for Alert Dialog Box
function showAlert(){

    // Display alert message
    alert("Hello! This is an Alert box.");

    // Display message on the webpage
    document.getElementById("output").innerHTML =
    "You clicked the Alert button.";
}


// Function for Confirm Dialog Box
function showConfirm(){

    // Confirm dialog asks user a question
    var result = confirm("Do you want to continue?");

    // If user clicks OK
    if(result == true){
        document.getElementById("output").innerHTML =
        "You clicked OK!";
    }

    // If user clicks Cancel
    else{
        document.getElementById("output").innerHTML =
        "You clicked Cancel!";
    }
}


// Function for Prompt Dialog Box
function showPrompt(){

    // Ask user for input
    var name = prompt("What is your name?");

    // If user enters a name
    if(name != null && name != ""){
        document.getElementById("output").innerHTML =
        "Hello, " + name + "!";
    }

    // If user clicks Cancel or leaves it blank
    else{
        document.getElementById("output").innerHTML =
        "You didn't enter a name.";
    }

}