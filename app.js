let board;
let game;

// 新しいゲームを開始する関数
function startNewGame() {
  game = new Shogi.Game(); // 新しいゲームインスタンスを作成
  renderBoard();
  updateGameStatus();
  document.getElementById("start-btn").disabled = true; // ゲーム中はボタンを無効に
  playAI(); // AIの手をプレイ
}

// ゲーム状態の更新
function updateGameStatus() {
  const status = document.getElementById('game-status');
  if (game.game_over()) {
    status.innerHTML = "<h2>ゲーム終了</h2><button id='start-btn' onclick='startNewGame()'>新しいゲーム</button>";
    document.getElementById("start-btn").disabled = false;
  } else {
    status.innerHTML = "<button id='start-btn' onclick='startNewGame()'>新しいゲーム</button>";
  }
}

// 盤面の描画
function renderBoard() {
  const boardElement = document.getElementById('board');
  boardElement.innerHTML = "";  // 盤面をリセット

  const pieces = game.board(); // 現在の盤面状態を取得

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const piece = pieces[row][col];
      const pieceElement = document.createElement("div");
      pieceElement.classList.add("square");

      if (piece) {
        pieceElement.textContent = piece.type; // 駒の種類を表示
        pieceElement.classList.add(piece.color);
      }

      pieceElement.onclick = () => makeMove(row, col);
      boardElement.appendChild(pieceElement);
    }
  }
}

// 手を指す関数
function makeMove(row, col) {
  // ユーザーが手を指す処理
  const move = game.legal_moves().find(move => {
    return move.to === Shogi.Util.coordinateToSquare(col, row);
  });

  if (move) {
    game.move(move);
    renderBoard();
    updateGameStatus();

    if (!game.game_over()) {
      setTimeout(playAI, 500);
    }
  }
}

// AIの手をプレイする
function playAI() {
  if (game.game_over()) return;

  const move = aiMove();
  game.move(move);
  renderBoard();
  updateGameStatus();
}

// 簡易的なAI（ランダムに合法的な手を選ぶ）
function aiMove() {
  const moves = game.legal_moves();
  const randomMove = moves[Math.floor(Math.random() * moves.length)];
  return randomMove;
}

// 初期化
startNewGame();
