document.addEventListener('DOMContentLoaded', () => {
  const WIN_SCORE = 3;

  const userNameEl = document.getElementById('userName');
  const userScoreEl = document.getElementById('userScore');
  const compScoreEl = document.getElementById('compScore');
  const userOrbEl = document.getElementById('userOrb');
  const compOrbEl = document.getElementById('compOrb');
  const roundStatusEl = document.getElementById('roundStatus');
  const generateBtn = document.getElementById('generateBtn');
  const resetBtn = document.getElementById('resetBtn');
  const radiantCard = document.getElementById('radiantCard');
  const direCard = document.getElementById('direCard');

  let userScore = 0;
  let compScore = 0;
  let roundNumber = 0;
  let isGameOver = false;

  // Запит і валідація імені під час завантаження сторінки
  function askPlayerName() {
    let promptMessage = 'Ласкаво просимо до Dota 2! Введіть ім’я героя (від 2 до 18 символів):';
    let attempts = 0;

    while (attempts < 5) {
      const input = prompt(promptMessage);

      // Якщо користувач натиснув «Скасувати» або закрив вікно
      if (input === null) {
        attempts++;
        promptMessage = 'Ім’я не може бути порожнім! Введіть ваше ім’я (від 2 до 18 символів):';
        continue;
      }

      const trimmedName = input.trim();

      if (trimmedName.length < 2 || trimmedName.length > 18) {
        attempts++;
        promptMessage = 'Помилка валідації! Довжина імені має бути від 2 до 18 символів:';
        continue;
      }

      return trimmedName;
    }

    // Резервне ім’я, якщо користувач 5 разів відхилив введення
    return 'Radiant Hero';
  }

  const playerName = askPlayerName();
  userNameEl.textContent = playerName;

  // Генерація випадкового цілого числа від 1 до 10
  function getRandomNumber(min = 1, max = 10) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Анімація оновлення рун
  function animateOrbs() {
    userOrbEl.classList.remove('pop');
    compOrbEl.classList.remove('pop');
    void userOrbEl.offsetWidth;
    userOrbEl.classList.add('pop');
    compOrbEl.classList.add('pop');
  }

  // Обробник одного раунду
  function playRound() {
    if (isGameOver) return;

    roundNumber++;
    const userNum = getRandomNumber(1, 10);
    const compNum = getRandomNumber(1, 10);

    userOrbEl.textContent = userNum;
    compOrbEl.textContent = compNum;
    animateOrbs();

    radiantCard.classList.remove('round-win');
    direCard.classList.remove('round-win');

    if (userNum > compNum) {
      userScore++;
      userScoreEl.textContent = userScore;
      radiantCard.classList.add('round-win');
      roundStatusEl.textContent = `Раунд ${roundNumber}: ${playerName} (${userNum}) сильніший за Dire (${compNum})! +1 бал Світлу.`;
    } else if (compNum > userNum) {
      compScore++;
      compScoreEl.textContent = compScore;
      direCard.classList.add('round-win');
      roundStatusEl.textContent = `Раунд ${roundNumber}: Dire (${compNum}) сильніший за ${playerName} (${userNum})! +1 бал Темряві.`;
    } else {
      roundStatusEl.textContent = `Раунд ${roundNumber}: Нічия (${userNum} : ${compNum})! Бали не нараховано.`;
    }

    // Перевірка перемоги (гра триває до 3 перемог)
    if (userScore === WIN_SCORE || compScore === WIN_SCORE) {
      isGameOver = true;
      generateBtn.disabled = true;
      resetBtn.classList.remove('hidden');

      if (userScore === WIN_SCORE) {
        roundStatusEl.textContent = `🏆 Трон Dire зруйновано! Переміг ${playerName} з рахунком ${userScore}:${compScore}!`;
      } else {
        roundStatusEl.textContent = `💀 Трон Radiant впав! Переміг Computer (Dire) з рахунком ${compScore}:${userScore}!`;
      }
    }
  }

  // Скидання гри для реваншу
  function resetGame() {
    userScore = 0;
    compScore = 0;
    roundNumber = 0;
    isGameOver = false;

    userScoreEl.textContent = '0';
    compScoreEl.textContent = '0';
    userOrbEl.textContent = '?';
    compOrbEl.textContent = '?';

    radiantCard.classList.remove('round-win');
    direCard.classList.remove('round-win');

    generateBtn.disabled = false;
    resetBtn.classList.add('hidden');
    roundStatusEl.textContent = 'Нова битва почалася! Натисніть Generate.';
  }

  generateBtn.addEventListener('click', playRound);
  resetBtn.addEventListener('click', resetGame);
});