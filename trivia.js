const questions = [
  {
    claim: 'A Cougar Tail is a maple bar about 15 inches long.',
    answer: true,
    explanation: 'This game-day favorite is long enough to share. BYU Dining Services makes it with maple frosting.',
    source: 'https://magazine.byu.edu/article/head-of-the-cougar-tails/',
  },
  {
    claim: 'BYU’s original plan for Y Mountain called for just one letter.',
    answer: false,
    explanation: 'The plan called for B, Y, and U. Crews started with the middle letter in 1906, and the Y ended up standing alone.',
    source: 'https://magazine.byu.edu/article/an-ode-to-the-y/',
  },
  {
    claim: 'Cosmo the Cougar made his campus debut in the 1980s.',
    answer: false,
    explanation: 'Cosmo debuted in 1953 at a pep rally before a football game against what is now Utah State.',
    source: 'https://magazine.byu.edu/article/history-cosmos/',
  },
  {
    claim: 'BYU’s Centennial Carillon Tower has 52 bells.',
    answer: true,
    explanation: 'A player can ring the bells from a keyboard inside the tower, reached by a spiral staircase.',
    source: 'https://archives.lib.byu.edu/agents/corporate_entities/2958',
  },
  {
    claim: 'LaVell Edwards Stadium has had that name since it opened.',
    answer: false,
    explanation: 'It was called Cougar Stadium before it was renamed in honor of BYU football coach LaVell Edwards.',
    source: 'https://byucougars.com/news/2001/09/24/cougars-return-to-grid-iron-after-20-day-layoff',
  },
  {
    claim: 'BYU began as Brigham Young Academy in 1875.',
    answer: true,
    explanation: 'The academy was founded in Provo and adopted the name Brigham Young University in 1903.',
    source: 'https://speeches.byu.edu/talks/merrill-j-bateman/pioneer-roots-world-class-worldwide-institution/',
  },
  {
    claim: 'Students once put the letters T-A-F-T on the mountainside below the Y.',
    answer: true,
    explanation: 'Students marked the mountain for U.S. President William Howard Taft’s visit to Provo and campus in 1909.',
    source: 'https://magazine.byu.edu/article/looking-back-27/',
  },
  {
    claim: 'The original Y Day tradition was a football game.',
    answer: false,
    explanation: 'The BYU community hiked up to maintain and whitewash the Y, then gathered for activities like picnics and dances.',
    source: 'https://magazine.byu.edu/article/an-ode-to-the-y/',
  },
];

const game = document.querySelector('#game');
const round = document.querySelector('#round');
const score = document.querySelector('#score');
const progress = document.querySelector('#progress');
const question = document.querySelector('#question');
const choices = document.querySelectorAll('[data-answer]');
const feedback = document.querySelector('#feedback');
const result = document.querySelector('#result');
const explanation = document.querySelector('#explanation');
const source = document.querySelector('#source');
const next = document.querySelector('#next');
const finish = document.querySelector('#finish');
const finalScore = document.querySelector('#final-score');
const sendoff = document.querySelector('#sendoff');
const replay = document.querySelector('#replay');

let current = 0;
let correct = 0;

function showQuestion() {
  round.textContent = `Question ${current + 1} of ${questions.length}`;
  score.textContent = `Score ${correct}`;
  progress.value = current;
  question.textContent = questions[current].claim;
  choices.forEach((choice) => {
    choice.disabled = false;
    choice.classList.remove('selected');
  });
  feedback.hidden = true;
  next.hidden = true;
}

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    if (choice.disabled) return;
    const item = questions[current];
    const isCorrect = (choice.dataset.answer === 'true') === item.answer;
    if (isCorrect) correct += 1;

    choices.forEach((button) => {
      button.disabled = true;
    });
    choice.classList.add('selected');
    score.textContent = `Score ${correct}`;
    progress.value = current + 1;

    const answer = item.answer ? 'True' : 'False';
    result.textContent = isCorrect ? `Correct! The answer is ${answer}.` : `The answer is ${answer}.`;
    explanation.textContent = item.explanation;
    source.href = item.source;
    feedback.hidden = false;
    next.textContent = current === questions.length - 1 ? 'See my score' : 'Next question';
    next.hidden = false;
    result.focus();
  });
});

next.addEventListener('click', () => {
  if (next.hidden) return;
  current += 1;
  if (current < questions.length) {
    showQuestion();
    question.focus();
    return;
  }
  game.hidden = true;
  finalScore.textContent = `${correct} out of ${questions.length}`;
  if (correct === questions.length) {
    sendoff.textContent = 'Perfect score! Go Cougs!';
  } else if (correct >= questions.length / 2) {
    sendoff.textContent = 'You know your way around the Y!';
  } else {
    sendoff.textContent = 'Every Cougar starts somewhere. Ready for a rematch?';
  }
  finish.hidden = false;
  finalScore.focus();
});

replay.addEventListener('click', () => {
  current = 0;
  correct = 0;
  finish.hidden = true;
  game.hidden = false;
  showQuestion();
  question.focus();
});

progress.max = questions.length;
showQuestion();
game.hidden = false;
