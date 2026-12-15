let counter = 0;
let yes_button = document.getElementById("yes");
let no_button = document.getElementById("no");
let question = document.getElementById("question");

function no() {
    switch(counter) {
        case 0:
            yes_button.style.width = "450px";   
            yes_button.style.height = "350px";
            yes_button.style.fontSize = "62px";
            no_button.style.width = "300px";   
            no_button.style.height = "200px";
            no_button.style.fontSize = "32px";

            question.innerText = "Pleasee click YES"; // CHANGE HERE!!! 📍📍📍

            break;
        case 1:
            yes_button.style.width = "650px";   
            yes_button.style.height = "550px";
            yes_button.style.fontSize = "72px";
            no_button.style.width = "250px";   
            no_button.style.height = "150px";
            no_button.style.fontSize = "22px";

            question.innerText = "Pleaseeeeeeeeeee"; // CHANGE HERE!!! 📍📍📍

            break;
        case 2:
            yes_button.style.width = "1000px";   
            yes_button.style.height = "700px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "200px";   
            no_button.style.height = "100px";
            no_button.style.fontSize = "16px";

            question.innerText = "PLEASEEEEEEEEEEEEEE"; // CHANGE HERE!!! 📍📍📍

            break;
        case 3:
            yes_button.style.width = "1400px";   
            yes_button.style.height = "800px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "100px";   
            no_button.style.height = "50px";
            no_button.style.fontSize = "10px";

            question.innerText = "VERY PRETTY PLEASEEEEEEEEEEEEEEEEEEEEEEEEEEEE"; // CHANGE HERE!!! 📍📍📍

            break;
        case 4:
            yes_button.style.width = "1800px";   
            yes_button.style.height = "850px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "50px";   
            no_button.style.height = "25px";
            no_button.style.fontSize = "6px";

            question.innerText = "WILL YOU [...] IM BEGGINGGGG PLS PLS PLS"; // CHANGE HERE!!! 📍📍📍

            break;
        case 5: 
            no_button.style.display = "none";
            yes_button.style.width = "100%";   
            yes_button.style.fontSize = "400px";  
            yes_button.style.margin = "0px";  
            yes_button.style.height = "864px";
            yes_button.style.borderRadius = "0px";

            question.innerText = "CLICK YES PLSSSS!!!"; // CHANGE HERE!!! 📍📍📍

        default:
            break;
    }


    counter += 1; 
}