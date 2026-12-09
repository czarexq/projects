const choices = ["rock", "paper", "scissors"]
let random_num = 0;
let round_win = document.getElementById("round_win");
score = {
  player: document.getElementById("player_score"),
  bot: document.getElementById("bot_score")
}
images = {
  player_img: document.getElementById("player_img"),
  bot_img: document.getElementById("bot_img")
}
function activate(a) {
  random_num = Math.floor(Math.random() * 3);
  images.bot_img.innerText = choices[random_num];
  images.player_img.innerText = a;

  if (images.bot_img.innerText == a) {
    console.log("remis")
    round_win.innerText = "Tie";
  }
  else if(a == "rock" && images.bot_img.innerText == "scissors" ||
    a == "paper" && images.bot_img.innerText == "rock" ||
    a == "scissors" && images.bot_img.innerText == "paper") 
  { 
    round_win.innerText = "You win!!"; 
    score.player.innerText++;
  }
  else {
    round_win.innerText = "You lose!!"
    score.bot.innerText++;
  }
}