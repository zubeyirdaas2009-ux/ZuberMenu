// ===== متغيرات اللعبة =====
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let playerWins = 0;
let computerWins = 0;
let draws = 0;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// ===== حركة اللاعب =====
function playerMove(index){
    if(board[index]==='' && gameActive){
        board[index]='X';
        updateDisplay();
        if(checkWinner('X')){
            gameActive=false;
            playerWins++;
            updateInfo('🎉 أنت فزت!');
            updateStats();
            return;
        }
        if(board.every(c=>c!=='')){
            gameActive=false;
            draws++;
            updateInfo('🤝 تعادل!');
            updateStats();
            return;
        }
        currentPlayer='O';
        updateInfo('💻 الكمبيوتر يفكر...');
        setTimeout(computerMove,400);
    }
}

// ===== حركة الكمبيوتر =====
function computerMove(){
    const empty = board.map((c,i)=>c===''?i:null).filter(i=>i!==null);
    const move = empty[Math.floor(Math.random()*empty.length)];
    board[move]='O';
    updateDisplay();

    if(checkWinner('O')){
        gameActive=false;
        computerWins++;
        updateInfo('💻 الكمبيوتر فاز!');
        updateStats();
        return;
    }
    if(board.every(c=>c!=='')){
        gameActive=false;
        draws++;
        updateInfo('🤝 تعادل!');
        updateStats();
        return;
    }
    currentPlayer='X';
    updateInfo('دورك الآن');
}

// ===== تحقق الفوز =====
function checkWinner(player){
    return winPatterns.some(p=>p.every(i=>board[i]===player));
}

// ===== تحديث العرض =====
function updateDisplay(){
    const cells=document.querySelectorAll('.cell');
    cells.forEach((cell,i)=>{
        cell.textContent=board[i];
        cell.classList.remove('x','o');
        if(board[i]==='X') cell.classList.add('x');
        if(board[i]==='O') cell.classList.add('o');
    });
}

// ===== تحديث معلومات اللعبة =====
function updateInfo(msg){ document.getElementById('gameInfo').textContent=msg; }
function updateStats(){
    document.getElementById('playerWins').textContent=playerWins;
    document.getElementById('computerWins').textContent=computerWins;
    document.getElementById('draws').textContent=draws;
}

// ===== إعادة تعيين =====
function resetGame(){
    board=['','','','','','','','',''];
    currentPlayer='X';
    gameActive=true;
    updateDisplay();
    updateInfo('دورك الآن');
}

// ===== لعبة جديدة =====
function newGame(){
    playerWins=0; computerWins=0; draws=0;
    resetGame();
    updateStats();
}