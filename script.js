const matches = document.querySelectorAll(".match");

matches.forEach(match => {
  const players = match.querySelectorAll(".player");

  players.forEach((player, index) => {
    player.addEventListener("click", () => {

      // Remove previous winner
      players.forEach(p => p.classList.remove("winner"));

      // Mark winner
      player.classList.add("winner");

      const nextId = match.dataset.next;

      if(nextId){
        const nextMatch = document.getElementById(nextId);
        const nextPlayers = nextMatch.querySelectorAll(".player");

        // Fill next round slot
        if(nextPlayers[0].innerText === "---"){
          nextPlayers[0].innerText = player.innerText;
        } else {
          nextPlayers[1].innerText = player.innerText;
        }
      }

      updateChampion();
    });
  });
});

/* Champion logic */
function updateChampion(){
  const final = document.getElementById("final");
  const players = final.querySelectorAll(".player");

  if(players[0].classList.contains("winner")){
    document.getElementById("champion").innerText =
      "🏆 Champion: " + players[0].innerText;
  }

  if(players[1].classList.contains("winner")){
    document.getElementById("champion").innerText =
      "🏆 Champion: " + players[1].innerText;
  }
}