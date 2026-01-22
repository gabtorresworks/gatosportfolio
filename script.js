	// ==================== BOOT SCREEN ====================
const bootScreen = document.getElementById('boot-screen');
const bootProgress = document.querySelector('.boot-progress-bar');
const bootMessage = document.querySelector('.boot-message');
const desktop = document.getElementById('desktop');

// Boot sequence
setTimeout(() => {
  bootProgress.style.width = '30%';
  bootMessage.textContent = 'Loading system files...';
}, 800);

setTimeout(() => {
  bootProgress.style.width = '60%';
  bootMessage.textContent = 'Initializing devices...';
}, 1800);

setTimeout(() => {
  bootProgress.style.width = '90%';
  bootMessage.textContent = 'Starting Gabriel\'s Portfolio...';
}, 2800);

setTimeout(() => {
  bootProgress.style.width = '100%';
  bootMessage.textContent = 'Welcome!';
  
  setTimeout(() => {
    bootScreen.style.opacity = '0';
    setTimeout(() => {
      bootScreen.style.display = 'none';
      desktop.style.display = 'block';
      updateClock();
      initPaint();
      initSettings();
      initCheeseTacToe();
    }, 1000);
  }, 500);
}, 3800);

// ==================== FIXED: NO TEXT SELECTION ON ICONS ====================
document.addEventListener('selectstart', function(e) {
  if (e.target.closest('.icon') || e.target.closest('#desktop') || e.target.closest('.title-bar')) {
    e.preventDefault();
  }
});

document.querySelectorAll('.icon').forEach(icon => {
  icon.addEventListener('dragstart', (e) => e.preventDefault());
});

// ==================== DESKTOP FUNCTIONALITY ====================
const apps = [
  "About","Resume","Education","Links","Gallery","Activities","DoodleDo","FAQs","Settings"
];

const startMenu = document.getElementById("start-menu");
const startBtn = document.getElementById("start-btn");
const search = document.getElementById("start-search");
const list = document.getElementById("start-list");

startBtn.onclick = () => {
  startMenu.style.display =
    startMenu.style.display === "block" ? "none" : "block";
  search.value = "";
  renderList(apps);
  search.focus();
};

document.addEventListener("click", e => {
  if (!startMenu.contains(e.target) && e.target !== startBtn) {
    startMenu.style.display = "none";
  }
});

function renderList(items) {
  list.innerHTML = "";
  items.forEach(name => {
    const div = document.createElement("div");
    div.className = "start-item";
    
    const iconSpan = document.createElement("span");
    iconSpan.className = "start-icon";
    
    const icons = {
      "About": "👤",
      "Resume": "📄",
      "Education": "🎓",
      "Links": "🔗",
      "Gallery": "🖼️",
      "Activities": "📁",
      "DoodleDo": "🎨",
      "FAQs": "ℹ️",
      "Settings": "⚙️"
    };
    
    iconSpan.textContent = icons[name] || "📄";
    div.appendChild(iconSpan);
    
    const textSpan = document.createElement("span");
    textSpan.textContent = name;
    div.appendChild(textSpan);
    
    div.onclick = () => {
      openWin(name.toLowerCase());
      startMenu.style.display = "none";
    };
    list.appendChild(div);
  });
}

search.oninput = () => {
  const q = search.value.toLowerCase();
  renderList(apps.filter(a => a.toLowerCase().includes(q)));
};

function openWin(id) {
  const win = document.getElementById(id);
  if (!win) return;
  
  win.style.display = "block";
  win.style.zIndex = Date.now();

  // Update active taskbar button
  document.querySelectorAll('.taskbar-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  let taskbarBtn = document.getElementById("btn-" + id);
  if (!taskbarBtn) {
    taskbarBtn = document.createElement("button");
    taskbarBtn.className = "taskbar-btn";
    taskbarBtn.id = "btn-" + id;
    taskbarBtn.textContent = win.querySelector(".title-bar span").textContent;
    taskbarBtn.onclick = () => {
      toggleWin(id);
    };
    document.getElementById("taskbar-windows").appendChild(taskbarBtn);
  }
  
  taskbarBtn.classList.add('active');
}

function toggleWin(id) {
  const win = document.getElementById(id);
  if (!win) return;
  
  const isVisible = win.style.display === "block";
  win.style.display = isVisible ? "none" : "block";
  
  if (!isVisible) {
    win.style.zIndex = Date.now();
  }
  
  const taskbarBtn = document.getElementById("btn-" + id);
  if (taskbarBtn) {
    taskbarBtn.classList.toggle('active', !isVisible);
  }
}

function minimizeWin(id) {
  document.getElementById(id).style.display = "none";
  const taskbarBtn = document.getElementById("btn-" + id);
  if (taskbarBtn) {
    taskbarBtn.classList.remove('active');
  }
}

function closeWin(id) {
  document.getElementById(id).style.display = "none";
  const btn = document.getElementById("btn-" + id);
  if (btn) btn.remove();
  
  // Special handling for games
  if (id === 'cheesetactoe-game') {
    quitToMenu();
  }
}

/* DRAG WINDOWS */
document.querySelectorAll(".window").forEach(win => {
  const bar = win.querySelector(".title-bar");
  
  bar.addEventListener('mousedown', function(e) {
    if (e.target.closest('.title-buttons')) return;
    
    let x = e.clientX - win.offsetLeft;
    let y = e.clientY - win.offsetTop;
    
    const onMouseMove = (e) => {
      let newLeft = e.clientX - x;
      let newTop = e.clientY - y;
      
      const maxLeft = window.innerWidth - win.offsetWidth;
      const maxTop = window.innerHeight - 150;
      
      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newTop = Math.max(0, Math.min(newTop, maxTop));
      
      win.style.left = newLeft + "px";
      win.style.top = newTop + "px";
    };
    
    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
    
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    
    win.style.zIndex = Date.now();
  });
});

// ==================== PHOTO VIEWER WITH PANNING ====================
let currentZoom = 1;
let isDragging = false;
let startX, startY;
let translateX = 0, translateY = 0;

function openPhotoViewer(imageUrl) {
  const viewer = document.getElementById('photo-viewer');
  const img = document.getElementById('photo-viewer-img');
  const container = document.getElementById('photo-container');
  
  img.src = imageUrl;
  currentZoom = 1;
  translateX = 0;
  translateY = 0;
  img.style.transform = `scale(${currentZoom}) translate(${translateX}px, ${translateY}px)`;
  
  // Reset container position
  container.style.overflow = 'hidden';
  
  openWin('photo-viewer');
}

function zoomIn() {
  currentZoom += 0.2;
  updateImageTransform();
}

function zoomOut() {
  if (currentZoom > 0.3) {
    currentZoom -= 0.2;
    updateImageTransform();
  }
}

function resetZoom() {
  currentZoom = 1;
  translateX = 0;
  translateY = 0;
  updateImageTransform();
}

function updateImageTransform() {
  const img = document.getElementById('photo-viewer-img');
  img.style.transform = `scale(${currentZoom}) translate(${translateX}px, ${translateY}px)`;
}

// Panning functionality
const photoContainer = document.getElementById('photo-container');
const photoViewerImg = document.getElementById('photo-viewer-img');

photoContainer.addEventListener('mousedown', function(e) {
  if (currentZoom > 1) {
    isDragging = true;
    photoContainer.classList.add('grabbing');
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
  }
});

document.addEventListener('mousemove', function(e) {
  if (!isDragging) return;
  
  translateX = e.clientX - startX;
  translateY = e.clientY - startY;
  
  // Limit panning based on zoom level
  const maxTranslate = (currentZoom - 1) * 100;
  translateX = Math.max(-maxTranslate, Math.min(maxTranslate, translateX));
  translateY = Math.max(-maxTranslate, Math.min(maxTranslate, translateY));
  
  updateImageTransform();
});

document.addEventListener('mouseup', function() {
  if (isDragging) {
    isDragging = false;
    photoContainer.classList.remove('grabbing');
  }
});

// Wheel zoom with panning
photoContainer.addEventListener('wheel', function(e) {
  e.preventDefault();
  
  const rect = photoContainer.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  const oldZoom = currentZoom;
  
  if (e.deltaY < 0) {
    currentZoom = Math.min(3, currentZoom + 0.2);
  } else {
    currentZoom = Math.max(0.3, currentZoom - 0.2);
  }
  
  // Adjust translation to zoom towards mouse position
  if (currentZoom > 1) {
    const zoomChange = currentZoom - oldZoom;
    translateX -= (mouseX - rect.width / 2 - translateX) * (zoomChange / oldZoom);
    translateY -= (mouseY - rect.height / 2 - translateY) * (zoomChange / oldZoom);
    
    // Limit panning
    const maxTranslate = (currentZoom - 1) * 100;
    translateX = Math.max(-maxTranslate, Math.min(maxTranslate, translateX));
    translateY = Math.max(-maxTranslate, Math.min(maxTranslate, translateY));
  } else {
    translateX = 0;
    translateY = 0;
  }
  
  updateImageTransform();
});

// ==================== PAINT APP FUNCTIONALITY ====================
let paintCanvas, paintCtx;
let currentTool = 'brush';
let isDrawing = false;
let currentColor = '#000000';
let brushSize = 5;

function initPaint() {
  paintCanvas = document.getElementById('paint-canvas');
  paintCtx = paintCanvas.getContext('2d');
  
  // Set canvas background to white
  paintCtx.fillStyle = '#ffffff';
  paintCtx.fillRect(0, 0, paintCanvas.width, paintCanvas.height);
  
  // Event listeners for drawing
  paintCanvas.addEventListener('mousedown', startDrawing);
  paintCanvas.addEventListener('mousemove', draw);
  paintCanvas.addEventListener('mouseup', stopDrawing);
  paintCanvas.addEventListener('mouseout', stopDrawing);
  
  // Color picker
  const colorPicker = document.getElementById('color-picker');
  colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    document.getElementById('current-color').style.background = currentColor;
  });
  
  // Brush size slider
  const brushSizeSlider = document.getElementById('brush-size');
  const brushSizeValue = document.getElementById('brush-size-value');
  
  brushSizeSlider.addEventListener('input', (e) => {
    brushSize = parseInt(e.target.value);
    brushSizeValue.textContent = brushSize;
  });
}

function selectTool(tool) {
  currentTool = tool;
  
  // Update active tool button
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  if (tool === 'brush') {
    document.querySelector('.tool-btn:nth-child(1)').classList.add('active');
  } else if (tool === 'eraser') {
    document.querySelector('.tool-btn:nth-child(2)').classList.add('active');
  } else if (tool === 'bucket') {
    document.querySelector('.tool-btn:nth-child(3)').classList.add('active');
  }
}

function selectColor(color) {
  currentColor = color;
  document.getElementById('color-picker').value = color;
  document.getElementById('current-color').style.background = color;
}

function startDrawing(e) {
  isDrawing = true;
  
  if (currentTool === 'bucket') {
    fillArea(e.offsetX, e.offsetY);
    return;
  }
  
  draw(e);
}

function draw(e) {
  if (!isDrawing) return;
  
  const x = e.offsetX;
  const y = e.offsetY;
  
  paintCtx.lineWidth = brushSize;
  paintCtx.lineCap = 'round';
  paintCtx.lineJoin = 'round';
  
  if (currentTool === 'brush') {
    paintCtx.strokeStyle = currentColor;
    paintCtx.lineTo(x, y);
    paintCtx.stroke();
    paintCtx.beginPath();
    paintCtx.moveTo(x, y);
  } else if (currentTool === 'eraser') {
    paintCtx.strokeStyle = '#ffffff';
    paintCtx.lineTo(x, y);
    paintCtx.stroke();
    paintCtx.beginPath();
    paintCtx.moveTo(x, y);
  }
}

function stopDrawing() {
  isDrawing = false;
  paintCtx.beginPath();
}

function fillArea(x, y) {
  const imageData = paintCtx.getImageData(0, 0, paintCanvas.width, paintCanvas.height);
  const targetColor = getPixelColor(imageData, x, y);
  const fillColor = hexToRgb(currentColor);
  
  if (colorsMatch(targetColor, fillColor)) return;
  
  const stack = [[x, y]];
  const visited = new Set();
  
  while (stack.length > 0) {
    const [cx, cy] = stack.pop();
    const key = `${cx},${cy}`;
    
    if (visited.has(key)) continue;
    if (cx < 0 || cx >= paintCanvas.width || cy < 0 || cy >= paintCanvas.height) continue;
    
    const currentPixelColor = getPixelColor(imageData, cx, cy);
    
    if (colorsMatch(currentPixelColor, targetColor)) {
      setPixelColor(imageData, cx, cy, fillColor);
      visited.add(key);
      
      stack.push([cx + 1, cy]);
      stack.push([cx - 1, cy]);
      stack.push([cx, cy + 1]);
      stack.push([cx, cy - 1]);
    }
  }
  
  paintCtx.putImageData(imageData, 0, 0);
}

function getPixelColor(imageData, x, y) {
  const index = (y * imageData.width + x) * 4;
  return [
    imageData.data[index],
    imageData.data[index + 1],
    imageData.data[index + 2],
    imageData.data[index + 3]
  ];
}

function setPixelColor(imageData, x, y, color) {
  const index = (y * imageData.width + x) * 4;
  imageData.data[index] = color[0];
  imageData.data[index + 1] = color[1];
  imageData.data[index + 2] = color[2];
  imageData.data[index + 3] = color[3];
}

function colorsMatch(color1, color2) {
  return color1[0] === color2[0] &&
         color1[1] === color2[1] &&
         color1[2] === color2[2] &&
         color1[3] === color2[3];
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b, 255];
}

function clearCanvas() {
  paintCtx.fillStyle = '#ffffff';
  paintCtx.fillRect(0, 0, paintCanvas.width, paintCanvas.height);
}

// ==================== CHEESE TAC TOE GAME ====================
let gameState = 'MENU';
let playerSide = 'cheese';
let botSide = 'mouse';
let difficulty = 'ez';
let playerScore = 0;
let botScore = 0;
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'player';
let gameActive = false;
let selectedSide = null;
let selectedDifficulty = null;
let isFlashing = false;

function initCheeseTacToe() {
  // Initialize game screens
  document.getElementById('menu-screen').style.display = 'flex';
  document.getElementById('select-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('result-screen').style.display = 'none';
  gameState = 'MENU';
  resetCheeseGame();
}

function resetCheeseGame() {
  playerScore = 0;
  botScore = 0;
  board = ['', '', '', '', '', '', '', '', ''];
  gameActive = false;
  selectedSide = null;
  selectedDifficulty = null;
  isFlashing = false;
  
  // Update UI
  document.getElementById('player-score').textContent = '0';
  document.getElementById('bot-score').textContent = '0';
  document.getElementById('play-btn').disabled = true;
  
  // Reset selections
  document.querySelectorAll('.side-option').forEach(opt => opt.classList.remove('selected'));
  document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('selected'));
}

function goToSelectScreen() {
  document.getElementById('menu-screen').style.display = 'none';
  document.getElementById('select-screen').style.display = 'flex';
  gameState = 'SELECT';
}

function selectSide(side) {
  selectedSide = side;
  playerSide = side;
  botSide = side === 'cheese' ? 'mouse' : 'cheese';
  
  // Update UI
  document.querySelectorAll('.side-option').forEach(opt => opt.classList.remove('selected'));
  document.getElementById(side + '-option').classList.add('selected');
  
  // Update game screen icons
  document.getElementById('player-icon').textContent = side === 'cheese' ? '🧀' : '🐭';
  document.getElementById('bot-icon').textContent = side === 'cheese' ? '🐭' : '🧀';
  
  checkPlayReady();
}

function selectDifficulty(diff) {
  selectedDifficulty = diff;
  difficulty = diff;
  
  // Update UI
  document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('selected'));
  document.querySelector('.' + diff + '-btn').classList.add('selected');
  
  checkPlayReady();
}

function checkPlayReady() {
  const playBtn = document.getElementById('play-btn');
  playBtn.disabled = !(selectedSide && selectedDifficulty);
}

function startGame() {
  if (!selectedSide || !selectedDifficulty) return;
  
  document.getElementById('select-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'flex';
  gameState = 'PLAYING';
  gameActive = true;
  isFlashing = false;
  
  // Initialize board
  const boardElement = document.getElementById('game-board');
  boardElement.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.onclick = () => playerMove(i);
    boardElement.appendChild(cell);
  }
  
  // Reset board state
  board = ['', '', '', '', '', '', '', '', ''];
  
  // Player always starts first
  currentPlayer = 'player';
  updateTurnIndicator();
}

function updateTurnIndicator() {
  const indicator = document.getElementById('turn-indicator');
  const icon = document.getElementById('turn-icon');
  const text = document.getElementById('turn-text');
  
  if (currentPlayer === 'player') {
    icon.textContent = playerSide === 'cheese' ? '🧀' : '🐭';
    text.textContent = 'Your turn';
    indicator.classList.add('blink');
  } else {
    icon.textContent = botSide === 'cheese' ? '🧀' : '🐭';
    text.textContent = 'Bot thinking...';
    indicator.classList.remove('blink');
  }
}

function playerMove(index) {
  if (!gameActive || currentPlayer !== 'player' || board[index] !== '' || isFlashing) return;
  
  // Make move
  board[index] = playerSide;
  const cell = document.querySelector(`.cell[data-index="${index}"]`);
  cell.textContent = playerSide === 'cheese' ? '🧀' : '🐭';
  cell.style.cursor = 'default';
  
  // Check for win/draw
  const result = checkGameResult();
  if (result === playerSide) {
    flashAndShowResult('win');
    return;
  }
  
  if (result === 'draw') {
    flashAndShowResult('draw');
    return;
  }
  
  // Switch to bot
  currentPlayer = 'bot';
  updateTurnIndicator();
  
  // Bot move with random delay
  const delay = 500 + Math.random() * 1500;
  setTimeout(makeBotMove, delay);
}

function makeBotMove() {
  if (!gameActive || currentPlayer !== 'bot' || isFlashing) return;
  
  let moveIndex;
  
  // AI based on difficulty
  if (difficulty === 'ez') {
    // Easy: Random move
    const emptyCells = board.map((cell, idx) => cell === '' ? idx : -1).filter(idx => idx !== -1);
    moveIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  } 
  else if (difficulty === 'mid') {
    // Medium: Try to win, block player, else random
    moveIndex = getWinningMove(botSide) || getWinningMove(playerSide) || getRandomMove();
  } 
  else { // xtreem
    // Hard: Minimax algorithm
    moveIndex = getBestMove();
  }
  
  // Make bot move
  board[moveIndex] = botSide;
  const cell = document.querySelector(`.cell[data-index="${moveIndex}"]`);
  cell.textContent = botSide === 'cheese' ? '🧀' : '🐭';
  cell.style.cursor = 'default';
  
  // Check for win/draw
  const result = checkGameResult();
  if (result === botSide) {
    flashAndShowResult('lose');
    return;
  }
  
  if (result === 'draw') {
    flashAndShowResult('draw');
    return;
  }
  
  // Switch back to player
  currentPlayer = 'player';
  updateTurnIndicator();
}

function getWinningMove(side) {
  // Check all possible winning moves
  for (let i = 0; i < 9; i++) {
    if (board[i] === '') {
      board[i] = side;
      if (checkWin(side)) {
        board[i] = '';
        return i;
      }
      board[i] = '';
    }
  }
  return null;
}

function getRandomMove() {
  const emptyCells = board.map((cell, idx) => cell === '' ? idx : -1).filter(idx => idx !== -1);
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function getBestMove() {
  // Simple minimax implementation for Tic Tac Toe
  let bestScore = -Infinity;
  let bestMove;
  
  for (let i = 0; i < 9; i++) {
    if (board[i] === '') {
      board[i] = botSide;
      let score = minimax(board, 0, false);
      board[i] = '';
      
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  
  return bestMove;
}

function minimax(board, depth, isMaximizing) {
  const scores = {
    [botSide]: 10 - depth,
    [playerSide]: depth - 10,
    'draw': 0
  };
  
  const result = checkGameResult();
  if (result !== null) {
    return scores[result] || 0;
  }
  
  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === '') {
        board[i] = botSide;
        let score = minimax(board, depth + 1, false);
        board[i] = '';
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === '') {
        board[i] = playerSide;
        let score = minimax(board, depth + 1, true);
        board[i] = '';
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function checkWin(side) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  
  for (const pattern of winPatterns) {
    if (pattern.every(index => board[index] === side)) {
      return pattern;
    }
  }
  return null;
}

function checkGameResult() {
  if (checkWin(playerSide)) return playerSide;
  if (checkWin(botSide)) return botSide;
  if (board.every(cell => cell !== '')) return 'draw';
  return null;
}

function flashAndShowResult(result) {
  if (isFlashing) return;
  
  gameActive = false;
  isFlashing = true;
  
  let squaresToFlash = [];
  let flashClass = '';
  
  if (result === 'win') {
    // Find winning squares
    squaresToFlash = checkWin(playerSide);
    flashClass = 'win-flash';
    playerScore++;
    document.getElementById('player-score').textContent = playerScore;
  } 
  else if (result === 'lose') {
    // Find winning squares
    squaresToFlash = checkWin(botSide);
    flashClass = 'lose-flash';
    botScore++;
    document.getElementById('bot-score').textContent = botScore;
  } 
  else { // draw
    // Flash all squares
    squaresToFlash = [0,1,2,3,4,5,6,7,8];
    flashClass = 'draw-flash';
  }
  
  // Flash the squares
  squaresToFlash.forEach(index => {
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    cell.classList.add(flashClass);
  });
  
  // Wait for flashing to finish
  setTimeout(() => {
    // Remove flash classes
    document.querySelectorAll('.cell').forEach(cell => {
      cell.classList.remove('win-flash', 'lose-flash', 'draw-flash');
    });
    
    // Show result screen
    showResult(result);
    isFlashing = false;
  }, 1500);
}

function showResult(result) {
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('result-screen').style.display = 'flex';
  gameState = 'RESULT';
  
  const icon = document.getElementById('result-icon');
  const title = document.getElementById('result-title');
  const message = document.getElementById('result-message');
  const score = document.getElementById('final-score');
  
  if (result === 'win') {
    icon.textContent = '🎉';
    title.textContent = 'VICTORY!';
    title.className = 'result-title win-title';
    message.textContent = playerSide === 'cheese' ? 'Cheese defeats Mouse!' : 'Mouse outsmarts Cheese!';
  } else if (result === 'lose') {
    icon.textContent = '😢';
    title.textContent = 'DEFEAT!';
    title.className = 'result-title lose-title';
    message.textContent = botSide === 'cheese' ? 'Cheese was too strong!' : 'Mouse was too clever!';
  } else {
    icon.textContent = '🤝';
    title.textContent = 'DRAW!';
    title.className = 'result-title draw-title';
    message.textContent = 'Stale-mate! No winners today!';
  }
  
  score.textContent = `${playerScore} - ${botScore}`;
}

function playAgain() {
  // Reset board but keep scores
  board = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  isFlashing = false;
  currentPlayer = 'player';
  
  // Clear cells
  document.querySelectorAll('.cell').forEach(cell => {
    cell.textContent = '';
    cell.style.cursor = 'pointer';
    cell.classList.remove('win-flash', 'lose-flash', 'draw-flash');
  });
  
  // Go back to game screen
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'flex';
  gameState = 'PLAYING';
  updateTurnIndicator();
}

function quitToMenu() {
  resetCheeseGame();
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('menu-screen').style.display = 'flex';
  gameState = 'MENU';
}

// ==================== SETTINGS FUNCTIONALITY ====================
function initSettings() {
  const brightnessSlider = document.getElementById('brightness-slider');
  const brightnessValue = document.getElementById('brightness-value');
  const contrastSlider = document.getElementById('contrast-slider');
  const contrastValue = document.getElementById('contrast-value');
  const themeSelect = document.getElementById('theme-select');
  const iconSizeSlider = document.getElementById('icon-size-slider');
  const iconSizeValue = document.getElementById('icon-size-value');
  const transparencySlider = document.getElementById('transparency-slider');
  const transparencyValue = document.getElementById('transparency-value');
  const snapWindows = document.getElementById('snap-windows');

  // FIXED BRIGHTNESS: 50% = normal (1.0), 100% = brighter (2.0)
  desktop.style.filter = 'brightness(1.0) contrast(1.0)';
  brightnessValue.textContent = '100%';

  // Brightness slider - FIXED LOGIC
  brightnessSlider.addEventListener('input', function() {
    const value = parseInt(this.value);
    brightnessValue.textContent = (50 + (value * 0.5)) + '%';
    
    // Calculate brightness: 0% = 0.5, 50% = 1.0, 100% = 2.0
    const brightness = 0.5 + (value / 100) * 1.5;
    const contrast = parseInt(contrastSlider.value) / 100;
    desktop.style.filter = `brightness(${brightness}) contrast(${contrast})`;
  });

  // Contrast slider
  contrastSlider.addEventListener('input', function() {
    const value = this.value;
    contrastValue.textContent = value + '%';
    const brightness = 0.5 + (parseInt(brightnessSlider.value) / 100) * 1.5;
    const contrast = value / 100;
    desktop.style.filter = `brightness(${brightness}) contrast(${contrast})`;
  });

  // Theme selector - COMPLETE THEME SYSTEM
  themeSelect.addEventListener('change', function() {
    const theme = this.value;
    applyTheme(theme);
  });

  // Icon size slider
  iconSizeSlider.addEventListener('input', function() {
    const value = this.value;
    iconSizeValue.textContent = value + 'px';
    
    document.querySelectorAll('.icon').forEach(icon => {
      icon.style.width = value + 'px';
      icon.style.height = value + 'px';
      icon.style.fontSize = (value * 0.37) + 'px';
    });
  });

  // Window transparency slider
  transparencySlider.addEventListener('input', function() {
    const value = this.value;
    transparencyValue.textContent = value + '%';
    const opacity = value / 100;
    
    document.querySelectorAll('.window').forEach(window => {
      window.style.opacity = opacity;
    });
  });

  // Window snap checkbox
  snapWindows.addEventListener('change', function() {
    if (this.checked) {
      document.querySelectorAll('.window').forEach(win => {
        win.style.transition = 'none';
      });
    } else {
      document.querySelectorAll('.window').forEach(win => {
        win.style.transition = 'all 0.2s ease';
      });
    }
  });

  // Initialize transparency
  document.querySelectorAll('.window').forEach(window => {
    window.style.opacity = transparencySlider.value / 100;
  });
}

// Complete theme system
function applyTheme(theme) {
  let desktopGradient, taskbarGradient, titlebarGradient, windowBg, textColor;
  
  switch(theme) {
    case 'green':
      desktopGradient = 'linear-gradient(#2d5a27, #1a3a15)';
      taskbarGradient = 'linear-gradient(to bottom, #2d5a27, #1a3a15)';
      titlebarGradient = 'linear-gradient(90deg, #1a4a1a, #2d6a2d)';
      windowBg = '#e0e0e0';
      textColor = '#000';
      break;
      
    case 'purple':
      desktopGradient = 'linear-gradient(#4a2a7a, #2d1a4a)';
      taskbarGradient = 'linear-gradient(to bottom, #4a2a7a, #2d1a4a)';
      titlebarGradient = 'linear-gradient(90deg, #3a1a6a, #4a2a7a)';
      windowBg = '#f0e0ff';
      textColor = '#000';
      break;
      
    case 'sunset':
      desktopGradient = 'linear-gradient(#ff6b6b, #4a90e2)';
      taskbarGradient = 'linear-gradient(to bottom, #ff6b6b, #4a90e2)';
      titlebarGradient = 'linear-gradient(90deg, #ff6b6b, #ffa500)';
      windowBg = '#fff0f0';
      textColor = '#000';
      break;
      
    case 'pink':
      desktopGradient = 'linear-gradient(#FFB6C1, #FF69B4)';
      taskbarGradient = 'linear-gradient(to bottom, #FFB6C1, #FF69B4)';
      titlebarGradient = 'linear-gradient(90deg, #FF69B4, #FF1493)';
      windowBg = '#fff0f5';
      textColor = '#000';
      break;
      
    case 'rainbow':
      desktopGradient = 'linear-gradient(45deg, #ff0000, #ff9900, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff)';
      taskbarGradient = 'linear-gradient(to right, #ff0000, #ff9900, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff)';
      titlebarGradient = 'linear-gradient(90deg, #ff0000, #ffff00, #00ff00)';
      windowBg = '#ffffff';
      textColor = '#000';
      break;
      
    case 'dark':
      desktopGradient = 'linear-gradient(#000000, #1a1a1a)';
      taskbarGradient = 'linear-gradient(to bottom, #000000, #1a1a1a)';
      titlebarGradient = 'linear-gradient(90deg, #000000, #333333)';
      windowBg = '#2a2a2a';
      textColor = '#fff';
      break;
      
    default: // default blue
      desktopGradient = 'linear-gradient(#1a3d6f, #0f1f3a)';
      taskbarGradient = 'linear-gradient(to bottom, #245edc, #1a4ec9)';
      titlebarGradient = 'linear-gradient(90deg, #0a246a, #1e40af)';
      windowBg = '#e0e0e0';
      textColor = '#000';
  }
  
  // Apply theme
  desktop.style.background = desktopGradient;
  document.getElementById('taskbar').style.background = taskbarGradient;
  document.querySelectorAll('.title-bar').forEach(bar => {
    bar.style.background = titlebarGradient;
  });
  document.querySelectorAll('.window').forEach(win => {
    win.style.background = windowBg;
    win.style.color = textColor;
  });
  document.querySelectorAll('.content').forEach(content => {
    content.style.background = theme === 'dark' ? '#333' : '#fff';
    content.style.color = theme === 'dark' ? '#fff' : '#000';
  });
}

// ==================== CLOCK ====================
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString();
  document.getElementById('taskbar-clock').textContent = `${dateString} ${timeString}`;
}

setInterval(updateClock, 1000);

// Initialize everything
updateClock();