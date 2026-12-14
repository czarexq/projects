let counter = 0;
let yes1 = document.getElementById("yes");
let no1 = document.getElementById("no");

function no() {
    switch(counter) {
        case 0: 
            yes1.style.fontSize = "60px";
            yes1.style.width = "400px";
            yes1.style.height = "300px";
            no1.style.fontSize = "50px";
            no1.style.width = "300px";
            no1.style.height = "200px";
        case 1: 
            yes1.style.fontSize = "60px";
            yes1.style.width = "400px";
            yes1.style.height = "300px";
            no1.style.fontSize = "50px";
            no1.style.width = "300px";
            no1.style.height = "200px";
    }

    counter += 1; 
}