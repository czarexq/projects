const choices = ["rock", "paper", "scissors"]

let random_num = 0;

score = {
  player: document.getElementById("player_score").innerText,
  bot: document.getElementById("bot_score").innerText
}

images = {
  player_img: document.getElementById("player_img").innerText,
  bot_img: document.getElementById("bot_img").innerText
}

function activate() {
  random_num = Math.floor(Math.random() * 3);
  switch(random_num) {
    case 0:
      images.bot_img.innerText == random_num; 
      console.log(images.bot_img)
  }
}

