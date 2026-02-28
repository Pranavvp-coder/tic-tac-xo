const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const winLine = document.getElementById("winLine");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let mode = "pvp";

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function setMode(m) {
  mode = m;
  resetGame();
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => {
  cell.addEventListener("click", () => handleClick(cell));
});

function handleClick(cell) {
  const index = cell.dataset.index;
  if (board[index] || !gameActive) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer);

  const winIndex = checkWin();
  if (winIndex !== null) {
    showWinLine(winIndex);
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (board.every(c => c)) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  if (mode === "cpu" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  let empty = board.map((v,i) => v === "" ? i : null).filter(v => v !== null);
  let move = empty[Math.floor(Math.random() * empty.length)];
  handleClick(cells[move]);
}

function checkWin() {
  for (let i = 0; i < winPatterns.length; i++) {
    const [a,b,c] = winPatterns[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return i;
    }
  }
  return null;
}

function showWinLine(i) {
  winLine.className = `win-line line-${i}`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(c => {
    c.textContent = "";
    c.classList.remove("X","O");
  });
  winLine.className = "win-line";
  currentPlayer = "X";
  gameActive = true;
}

function toggleTheme() {
  document.body.classList.toggle("light");
}
