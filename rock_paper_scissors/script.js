const choices = ["rock", "paper", "scissors"]

let random_num = 0;

score = {
  player: document.getElementById("player_score").innerText,
  bot: document.getElementById("bot_score").innerText
}

images = {
  player_img: document.getElementById("player_img"),
  bot_img: document.getElementById("bot_img")
}

function activate(a) {
  random_num = Math.floor(Math.random() * 3);
  images.bot_img.innerText = choices[random_num];
  images.player_img.innerText = a;
}

