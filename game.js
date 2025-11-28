let MAX_PLAYER = 100;
let MAX_ENEMY = 100;

let playerHP = MAX_PLAYER;
let enemyHP = MAX_ENEMY;

let playerTurn = true;
let busy = false;

// DOM 요소
const playerHpText = document.getElementById("player-hp-text");
const enemyHpText = document.getElementById("enemy-hp-text");
const playerHpBar = document.getElementById("player-hp-bar");
const enemyHpBar = document.getElementById("enemy-hp-bar");
const logEl = document.getElementById("log");

// 버튼
const attackBtn = document.getElementById("attack-btn");
const skillBtn = document.getElementById("skill-btn");
const potionBtn = document.getElementById("potion-btn");
const resetBtn = document.getElementById("reset-btn");

// 유틸
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function log(text) {
  const div = document.createElement("div");
  div.textContent = text;
  logEl.appendChild(div);
  logEl.scrollTop = logEl.scrollHeight;
}

function updateUI() {
  playerHpText.textContent = `${playerHP} / ${MAX_PLAYER}`;
  enemyHpText.textContent = `${enemyHP} / ${MAX_ENEMY}`;

  playerHpBar.style.width = Math.max(0, (playerHP / MAX_PLAYER) * 100) + "%";
  enemyHpBar.style.width = Math.max(0, (enemyHP / MAX_ENEMY) * 100) + "%";

  const gameOver = playerHP <= 0 || enemyHP <= 0;

  attackBtn.disabled = busy || !playerTurn || gameOver;
  skillBtn.disabled = busy || !playerTurn || gameOver;
  potionBtn.disabled = busy || !playerTurn || gameOver || playerHP === MAX_PLAYER;
}

function checkGameEnd() {
  if (enemyHP <= 0) {
    log("🎉 플레이어 승리!");
    playerTurn = false;
    updateUI();
    return true;
  }

  if (playerHP <= 0) {
    log("💀 플레이어 패배...");
    playerTurn = false;
    updateUI();
    return true;
  }

  return false;
}

function enemyAttack() {
  busy = true;
  updateUI();

  setTimeout(() => {
    const dmg = rand(5, 20);
    playerHP = Math.max(0, playerHP - dmg);
    log(`적이 ${dmg} 데미지를 입혔습니다.`);

    busy = false;
    playerTurn = true;
    updateUI();
    checkGameEnd();
  }, 700);
}

function playerAttack() {
  if (busy || !playerTurn) return;

  busy = true;
  updateUI();

  const dmg = rand(5, 20);
  enemyHP = Math.max(0, enemyHP - dmg);
  log(`플레이어가 ${dmg} 데미지를 입혔습니다.`);

  setTimeout(() => {
    busy = false;
    playerTurn = false;
    updateUI();
    if (!checkGameEnd()) enemyAttack();
  }, 250);
}

function playerSkill() {
  if (busy || !playerTurn) return;

  busy = true;
  updateUI();

  const dmg = rand(18, 35);
  enemyHP = Math.max(0, enemyHP - dmg);
  log(`플레이어가 스킬을 사용해 ${dmg} 데미지를 입혔습니다!`);

  setTimeout(() => {
    busy = false;
    playerTurn = false;
    updateUI();
    if (!checkGameEnd()) enemyAttack();
  }, 350);
}

function usePotion() {
  if (busy || !playerTurn) return;
  if (playerHP === MAX_PLAYER) {
    log("이미 HP가 가득합니다.");
    return;
  }

  busy = true;
  updateUI();

  const heal = 30;
  playerHP = Math.min(MAX_PLAYER, playerHP + heal);
  log(`포션을 사용해 ${heal} 회복했습니다.`);

  setTimeout(() => {
    busy = false;
    playerTurn = false;
    updateUI();
    if (!checkGameEnd()) enemyAttack();
  }, 300);
}

function resetGame() {
  playerHP = MAX_PLAYER;
  enemyHP = MAX_ENEMY;
  playerTurn = true;
  busy = false;
  logEl.innerHTML = "";
  log("게임을 리셋했습니다.");
  updateUI();
}

// 이벤트 바인딩
attackBtn.addEventListener("click", playerAttack);
skillBtn.addEventListener("click", playerSkill);
potionBtn.addEventListener("click", usePotion);
resetBtn.addEventListener("click", resetGame);

// 초기 실행
log("게임 로드됨. 플레이어 선공.");
updateUI();
