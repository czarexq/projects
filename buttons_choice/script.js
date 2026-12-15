let counter = 0;
let yes_button = document.getElementById("yes");
let no_button = document.getElementById("no");

function no() {
    switch(counter) {
        case 0:
            yes_button.style.width = "450px";   
            yes_button.style.height = "350px";
            yes_button.style.fontSize = "62px";
            no_button.style.width = "300px";   
            no_button.style.height = "200px";
            no_button.style.fontSize = "32px";
            break;
        case 1:
            yes_button.style.width = "650px";   
            yes_button.style.height = "550px";
            yes_button.style.fontSize = "72px";
            no_button.style.width = "250px";   
            no_button.style.height = "150px";
            no_button.style.fontSize = "22px";
            break;
        case 2:
            yes_button.style.width = "1000px";   
            yes_button.style.height = "700px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "200px";   
            no_button.style.height = "100px";
            no_button.style.fontSize = "16px";
            break;
        case 3:
            yes_button.style.width = "1400px";   
            yes_button.style.height = "800px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "100px";   
            no_button.style.height = "50px";
            no_button.style.fontSize = "10px";
            break;
        case 4:
            yes_button.style.width = "1800px";   
            yes_button.style.height = "800px";
            yes_button.style.fontSize = "82px";
            no_button.style.width = "50px";   
            no_button.style.height = "25px";
            no_button.style.fontSize = "6px";
            break;
        case 5: 
            no_button.style.display = "none";
            yes_button.style.width = "100%";   
            yes_button.style.fontSize = "400px";  
            yes_button.style.margin = "0px";  
            yes_button.style.height = "864px";
            yes_button.style.borderRadius = "0px";
        default:
            break;
    }


    counter += 1; 
}