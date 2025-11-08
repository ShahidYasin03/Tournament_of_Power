const matches = [
  { id: 1, p1: "Ahmed", p2: "Ateeq", winner: "" },
  { id: 2, p1: "Ahmed", p2: "Yazdan", winner: "" },
  { id: 3, p1: "Ateeq", p2: "Yazdan", winner: "" },
  { id: 4, p1: "Ahmed", p2: "Farhan", winner: "" },
  { id: 5, p1: "Ateeq", p2: "Zaid", winner: "" },
  { id: 6, p1: "Yazdan", p2: "Shahid", winner: "" },
  { id: 7, p1: "Farhan", p2: "Zaid", winner: "" },
  { id: 8, p1: "Farhan", p2: "Shahid", winner: "" },
  { id: 9, p1: "Zaid", p2: "Shahid", winner: "" },
];

const players = ["Ahmed", "Zaid", "Ateeq", "Farhan", "Yazdan", "Shahid"];

const matchesContainer = document.getElementById("matchesContainer");
const scoreboardBody = document.getElementById("scoreboardBody");
const resultsList = document.getElementById("resultsList");
const semifinalsList = document.getElementById("semifinalsList");

function renderMatches() {
  matchesContainer.innerHTML = "";
  matches.forEach((match) => {
    const div = document.createElement("div");
    div.className = "match";
    div.innerHTML = `
        <div>
          <div><b>Match ${match.id}</b></div>
          <div>${match.p1} vs ${match.p2}</div>
        </div>
        <div class="match-buttons">
          <button data-player="${match.p1}" data-id="${match.id}" class="${
      match.winner === match.p1 ? "selected" : ""
    }">${match.p1}</button>
          <button data-player="${match.p2}" data-id="${match.id}" class="${
      match.winner === match.p2 ? "selected" : ""
    }">${match.p2}</button>
        </div>
      `;
    matchesContainer.appendChild(div);
  });

  document.querySelectorAll(".match-buttons button").forEach((button) => {
    button.addEventListener("click", () => {
      const id = parseInt(button.getAttribute("data-id"));
      const player = button.getAttribute("data-player");
      handleWinner(id, player);
    });
  });
}

function renderSemifinals() {
  const allMatchesPlayed = matches.every(m => m.winner);
  if (!allMatchesPlayed) {
    semifinalsList.textContent = 'Semifinals will be calculated after all matches are played.';
    return;
  }

  // Calculate final scores
  const scores = {};
  players.forEach(p => scores[p] = { wins: 0 });
  matches.forEach(m => {
    if (m.winner) scores[m.winner].wins += 1;
  });

  // Sort players by wins descending
  const top4 = [...players].sort((a, b) => {
    if (scores[b].wins === scores[a].wins) {
      // Tie-breaker: alphabetical order
      return a.localeCompare(b);
    }
    return scores[b].wins - scores[a].wins;
  }).slice(0, 4);

  // Display semifinals
  semifinalsList.innerHTML = `
    <ul>
      <li>Semifinal 1: ${top4[0]} vs ${top4[1]}</li>
      <li>Semifinal 2: ${top4[2]} vs ${top4[3]}</li>
    </ul>
  `;
}



function handleWinner(id, player) {
  const match = matches.find((m) => m.id === id);
  match.winner = player;
  renderMatches();
  renderScoreboard();
  renderResults();
  renderSemifinals();
}

function renderScoreboard() {
  const scores = {};
  players.forEach((p) => (scores[p] = { wins: 0, matchesPlayed: 0 }));
  matches.forEach((m) => {
    if (m.winner) {
      scores[m.p1].matchesPlayed += 1;
      scores[m.p2].matchesPlayed += 1;
      scores[m.winner].wins += 1;
    }
  });

  scoreboardBody.innerHTML = "";
  players.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><b>${p}</b></td><td>${scores[p].matchesPlayed}</td><td>${scores[p].wins}</td><td>${scores[p].wins}</td>`;
    scoreboardBody.appendChild(tr);
  });
}

function renderResults() {
  resultsList.innerHTML = "";
  matches.forEach((m) => {
    const li = document.createElement("li");
    li.textContent = `Match ${m.id}: ${
      m.winner ? m.winner + " won" : "Pending"
    }`;
    resultsList.appendChild(li);
  });
}
function renderSemifinals() {
  const allMatchesPlayed = matches.every((m) => m.winner);
  if (!allMatchesPlayed) {
    semifinalsList.textContent =
      "Semifinals will be calculated after all matches are played.";
    return;
  }

  const scores = {};
  players.forEach((p) => (scores[p] = { wins: 0 }));
  matches.forEach((m) => {
    if (m.winner) scores[m.winner].wins += 1;
  });

  // Sort players by wins
  const sorted = [...players].sort((a, b) => scores[b].wins - scores[a].wins);

  // Check for tie in 4th place
  const fourthScore = scores[sorted[3]].wins;
  const tiedForFourth = sorted.filter(p => scores[p].wins === fourthScore);

  if (tiedForFourth.length > 1) {
    // Try to resolve tie using head-to-head
    let resolved4th = null;
    const matchBetween = matches.find(
      m =>
        tiedForFourth.includes(m.p1) &&
        tiedForFourth.includes(m.p2)
    );
    if (matchBetween && matchBetween.winner) {
      resolved4th = matchBetween.winner;
    }

    if (resolved4th) {
      sorted.splice(sorted.indexOf(resolved4th), 1);
      sorted.splice(3, 0, resolved4th);
    } else {
      // Unresolved tie
      semifinalsList.innerHTML = `
        <p>⚠️ Tie for 4th place between ${tiedForFourth.join(
          " & "
        )}. Play a tiebreak match to decide!</p>
      `;
      return;
    }
  }

  // Pick top 4 after resolving
  const top4 = sorted.slice(0, 4);
  semifinalsList.innerHTML = `
    <ul>
      <li>Semifinal 1: ${top4[0]} vs ${top4[1]}</li>
      <li>Semifinal 2: ${top4[2]} vs ${top4[3]}</li>
    </ul>
  `;
}


// Initial render
renderMatches();
renderScoreboard();
renderResults();
renderSemifinals();
