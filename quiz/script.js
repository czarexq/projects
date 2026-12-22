let score = document.getElementById("score");
let restart = document.getElementById("restart");
let img_hid = document.getElementById("img_hid"); 
let credits = document.getElementById("credits");
function finish() {
  question.innerText = `Great job!! You scored ${+score.innerText}/10 points`;
  option_1.style.display = option_2.style.display = option_3.style.display = option_4.style.display = "none";
  restart.style.display = "inline"
  img_hid.innerHTML = '<img src="rizz.png" alt="siema">'
  credits.style.display = "inline";
}
function restart_site() {
  location.reload();
  
}


function first_question() {
  question.innerText = "1. What does HTML stand for?";
  option_1.innerText = "HighText Machine Language";
  option_2.innerText = "HyperText Markup Language";
  option_3.innerText = "Hyperlink and Text Management";
  option_4.innerText = "Home Tool Markup Language";
}
function second_question() {
  question.innerText = "2. In JavaScript, which keyword is used to declare a variable that can be changed?";
  option_1.innerText = "const";
  option_2.innerText = "let";
  option_3.innerText = "fixed";
  option_4.innerText = "static";
}
function third_question() {
  question.innerText = "3. What is the main purpose of CSS?";
  option_1.innerText = "To create logic";
  option_2.innerText = "To manage databases";
  option_3.innerText = "To style web pages";
  option_4.innerText = "To send emails";
}
function fourth_question() {
  question.innerText = "4. Which Git command is used to copy a repository to your local machine?";
  option_1.innerText = "git copy";
  option_2.innerText = "git download";
  option_3.innerText = "git push";
  option_4.innerText = "git clone";
}
function fifth_question() {
  question.innerText = "5. What is a 'Boolean' in programming?";
  option_1.innerText = "A type of loop";
  option_2.innerText = "A data type (True/False)";
  option_3.innerText = "A CSS property";
  option_4.innerText = "A HTML tag";
}
function sixth_question() {
  question.innerText = "6. Which Git command moves changes to the 'Staging Area'?";
  option_1.innerText = "git add";
  option_2.innerText = "git commit";
  option_3.innerText = "git stage-now";
  option_4.innerText = "git upload";
}
function seventh_question() {
  question.innerText = "7. What does 'Dry Run' mean in coding?";
  option_1.innerText = "Coding without water";
  option_2.innerText = "Running on paper";
  option_3.innerText = "Testing without executing";
  option_4.innerText = "Deleting the code";
}
function eighth_question() {
  question.innerText = "8. In Git, what is the 'HEAD'?";
  option_1.innerText = "The top line";
  option_2.innerText = "The first commit";
  option_3.innerText = "A pointer to current branch";
  option_4.innerText = "The GitHub logo";
}
function ninth_question() {
  question.innerText = "9. What is an 'Array' used for?";
  option_1.innerText = "To store multiple values";
  option_2.innerText = "To connect to Wi-Fi";
  option_3.innerText = "To delete folders";
  option_4.innerText = "To name a variable";
}
function tenth_question() {
  question.innerText = "10. What does the 'm' stand for in: git commit -m 'Message'?";
  option_1.innerText = "modify";
  option_2.innerText = "main";
  option_3.innerText = "move";
  option_4.innerText = "message";
}


let counter = 0;

function click_trigger(a) {
  switch (counter) {
    case 0:
      first_question(a);
      counter += 1;
      break;
    case 1:
      second_question(a);
      counter += 1;
      if (a == 2) {score.innerText = +score.innerText + 1}
      break;
    case 2:
      third_question(a);
      counter += 1;
      if (a == 2) {score.innerText = +score.innerText + 1}
      break;
    case 3:
      fourth_question(a);
      counter += 1;
      if (a == 3) {score.innerText = +score.innerText + 1}
      break;
    case 4:     
      fifth_question(a);
      counter += 1;
      if (a == 4) {score.innerText = +score.innerText + 1}
      break;
    case 5:
      sixth_question(a);
      counter += 1;
      if (a == 2) {score.innerText = +score.innerText + 1}
      break;
    case 6:
      seventh_question(a);
      counter += 1;
      if (a == 1) {score.innerText = +score.innerText + 1}
      break;
    case 7:
      eighth_question(a);
      counter += 1;
      if (a == 3) {score.innerText = +score.innerText + 1}
      break;
    case 8:
      ninth_question(a);
      counter += 1;
      if (a == 3) {score.innerText = +score.innerText + 1}
      break;
    case 9:
      tenth_question(a);
      counter += 1;
      if (a == 1) {score.innerText = +score.innerText + 1}
      break;
    case 10:
      if (a == 4) {score.innerText = +score.innerText + 1}
      finish();
      break;
    default:
      break;
  }
}