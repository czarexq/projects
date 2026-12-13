const choices = ['<img src="rock.jpeg" alt="rock" id="choice">',
   '<img src="paper.jpeg" alt="paper" id="choice">',
  '<img src="scissors.jpeg" alt="scissors" id="choice">']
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
  images.bot_img.innerHTML = choices[random_num];
  images.player_img.innerHTML = '<img src="' + a + '.jpeg" alt="rock" id="choice">';

  if (images.bot_img.innerHTML == '<img src="' + a + '.jpeg" alt="' + a + '" id="choice">') {
    console.log("remis")
    round_win.innerText = "Tie";
  }
  else if(a == "rock" && images.bot_img.innerHTML == '<img src="scissors.jpeg" alt="scissors" id="choice">' ||
    a == "paper" && images.bot_img.innerHTML == '<img src="rock.jpeg" alt="rock" id="choice">' ||
    a == "scissors" && images.bot_img.innerHTML == '<img src="paper.jpeg" alt="paper" id="choice">') 
  { 
    round_win.innerText = "You win!!"; 
    score.player.innerText++;
  }
  else {
    round_win.innerText = "You lose!!"
    score.bot.innerText++;
  }
}