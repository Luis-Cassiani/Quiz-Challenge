// Game data - Questions focused on Verb "To Be" and Simple Past
const questions = {
    trueFalse: [
        // Present "To Be" questions
        {
            question: "I am a student.",
            correctAnswer: true
        },
        {
            question: "She are a doctor.",
            correctAnswer: false
        },
        {
            question: "We is happy.",
            correctAnswer: false
        },
        {
            question: "They are at school.",
            correctAnswer: true
        },
        {
            question: "He am tall.",
            correctAnswer: false
        },
        {
            question: "It is raining today.",
            correctAnswer: true
        },
        {
            question: "The book are on the table.",
            correctAnswer: false
        },
        {
            question: "My parents are at work.",
            correctAnswer: true
        },
        {
            question: "She is from Brazil.",
            correctAnswer: true
        },
        {
            question: "I is hungry.",
            correctAnswer: false
        },
        {
            question: "The dogs is in the garden.",
            correctAnswer: false
        },
        {
            question: "He is twenty years old.",
            correctAnswer: true
        },
        {
            question: "The water are cold.",
            correctAnswer: false
        },
        {
            question: "I am not tired.",
            correctAnswer: true
        },
        {
            question: "She are not here.",
            correctAnswer: false
        },
        // Past Simple questions
        {
            question: "I was at home yesterday.",
            correctAnswer: true
        },
        {
            question: "She were happy last night.",
            correctAnswer: false
        },
        {
            question: "We was at the party.",
            correctAnswer: false
        },
        {
            question: "They were students last year.",
            correctAnswer: true
        },
        {
            question: "He were tired after work.",
            correctAnswer: false
        },
        {
            question: "I played soccer yesterday.",
            correctAnswer: true
        },
        {
            question: "She go to the store last night.",
            correctAnswer: false
        },
        {
            question: "We watched a movie last weekend.",
            correctAnswer: true
        },
        {
            question: "They eated dinner at 7 PM.",
            correctAnswer: false
        },
        {
            question: "He studied for the exam.",
            correctAnswer: true
        }
    ],
    multipleChoice: [
        {
            question: "She ___ a teacher.",
            answers: ["am", "is", "are", "be"],
            correct: 1
        },
        {
            question: "We ___ at home.",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        {
            question: "They ___ my friends.",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        {
            question: "It ___ cold outside.",
            answers: ["am", "is", "are", "be"],
            correct: 1
        },
        {
            question: "You ___ very kind.",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        {
            question: "He ___ not here.",
            answers: ["am", "is", "are", "be"],
            correct: 1
        },
        {
            question: "I ___ from Spain.",
            answers: ["am", "is", "are", "be"],
            correct: 0
        },
        {
            question: "The children ___ playing.",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        {
            question: "My sister ___ a doctor.",
            answers: ["am", "is", "are", "be"],
            correct: 1
        },
        {
            question: "The books ___ on the shelf.",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        {
            question: "She ___ in the classroom.",
            answers: ["am not", "is not", "are not", "be not"],
            correct: 1
        },
        {
            question: "I ___ a student.",
            answers: ["am not", "is not", "are not", "be not"],
            correct: 0
        },
        {
            question: "They ___ at the party.",
            answers: ["am not", "is not", "are not", "be not"],
            correct: 2
        },
        {
            question: "___ she your sister?",
            answers: ["Am", "Is", "Are", "Be"],
            correct: 1
        },
        {
            question: "Where ___ my keys?",
            answers: ["am", "is", "are", "be"],
            correct: 2
        },
        // Past Simple questions
        {
            question: "I ___ tired yesterday.",
            answers: ["was", "were", "am", "is"],
            correct: 0
        },
        {
            question: "They ___ at the beach last summer.",
            answers: ["was", "were", "are", "is"],
            correct: 1
        },
        {
            question: "She ___ in London last year.",
            answers: ["was", "were", "am", "are"],
            correct: 0
        },
        {
            question: "We ___ happy with the results.",
            answers: ["was", "were", "is", "am"],
            correct: 1
        },
        {
            question: "Yesterday, I ___ to the store.",
            answers: ["go", "went", "gone", "going"],
            correct: 1
        },
        {
            question: "She ___ a cake for the party.",
            answers: ["make", "maked", "made", "making"],
            correct: 2
        },
        {
            question: "We ___ TV last night.",
            answers: ["watch", "watched", "watching", "watches"],
            correct: 1
        },
        {
            question: "They ___ soccer yesterday.",
            answers: ["play", "played", "playing", "plays"],
            correct: 1
        },
        {
            question: "He ___ his homework quickly.",
            answers: ["finish", "finishes", "finished", "finishing"],
            correct: 2
        },
        {
            question: "I ___ a letter to my friend.",
            answers: ["write", "wrote", "written", "writing"],
            correct: 1
        }
    ]
};

// El resto del código se mantiene igual...
// Game state
let gameState = {
    teamA: {
        name: "Team A",
        score: 0
    },
    teamB: {
        name: "Team B",
        score: 0
    },
    currentTeam: "A",
    currentBox: null,
    answeredBoxes: [],
    currentQuestion: null,
    questionType: null,
    usedQuestions: {
        trueFalse: [],
        multipleChoice: []
    }
};

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const playAgainBtn = document.getElementById('play-again');
const continueBtn = document.getElementById('continue-btn');
const trueBtn = document.getElementById('true-btn');
const falseBtn = document.getElementById('false-btn');

const teamAInput = document.getElementById('team-a');
const teamBInput = document.getElementById('team-b');

const teamANameEl = document.getElementById('team-a-name');
const teamBNameEl = document.getElementById('team-b-name');
const teamAPointsEl = document.getElementById('team-a-points');
const teamBPointsEl = document.getElementById('team-b-points');
const currentTeamEl = document.getElementById('current-team');

const finalTeamANameEl = document.getElementById('final-team-a-name');
const finalTeamBNameEl = document.getElementById('final-team-b-name');
const finalTeamAPointsEl = document.getElementById('final-team-a-points');
const finalTeamBPointsEl = document.getElementById('final-team-b-points');
const winnerTextEl = document.getElementById('winner-text');

const questionsBoard = document.getElementById('questions-board');
const questionText = document.getElementById('question-text');
const answerResult = document.getElementById('answer-result');
const trueFalseButtons = document.getElementById('true-false-buttons');
const multipleChoice = document.getElementById('multiple-choice');
const choiceButtons = document.querySelectorAll('.choice-btn');

// Event Listeners
startBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', resetGame);
continueBtn.addEventListener('click', continueToBoard);
trueBtn.addEventListener('click', () => checkAnswer(true));
falseBtn.addEventListener('click', () => checkAnswer(false));

choiceButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        checkAnswer(parseInt(e.target.dataset.index));
    });
});

// Functions
function startGame() {
    // Set team names
    gameState.teamA.name = teamAInput.value || "Team A";
    gameState.teamB.name = teamBInput.value || "Team B";
    
    // Update UI with team names
    teamANameEl.textContent = gameState.teamA.name;
    teamBNameEl.textContent = gameState.teamB.name;
    currentTeamEl.textContent = gameState.teamA.name;
    
    // Reset used questions
    gameState.usedQuestions = {
        trueFalse: [],
        multipleChoice: []
    };
    
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    updateScores();
    renderBoxes();
}

function renderBoxes() {
    questionsBoard.innerHTML = '';
    
    // Create different types of boxes with point values between 5 and 25
    const boxTypes = [
        { type: 'points', count: 10 },
        { type: 'steal', count: 4 },
        { type: 'bonus', count: 3 },
        { type: 'risk', count: 2 }
    ];
    
    let allBoxes = [];
    
    boxTypes.forEach(boxType => {
        for (let i = 0; i < boxType.count; i++) {
            // Generate random points between 5 and 25
            const points = Math.floor(Math.random() * 21) + 5;
            allBoxes.push({
                type: boxType.type,
                value: points
            });
        }
    });
    
    // Shuffle boxes
    allBoxes = shuffleArray(allBoxes);
    
    // Create boxes (only 16 for the board)
    allBoxes.slice(0, 16).forEach((box, index) => {
        const boxElement = document.createElement('div');
        boxElement.className = `box ${box.type}-box`;
        if (gameState.answeredBoxes.includes(index)) {
            boxElement.classList.add('answered');
        } else {
            boxElement.addEventListener('click', () => selectBox(index, box));
        }
        boxElement.innerHTML = `${index + 1}`;
        questionsBoard.appendChild(boxElement);
    });
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function selectBox(index, box) {
    gameState.currentBox = { index, ...box };
    
    // Randomly select question type
    const randomType = Math.random() > 0.5 ? 'trueFalse' : 'multipleChoice';
    gameState.questionType = randomType;
    
    // Get a random question that hasn't been used yet
    const questionsArray = questions[randomType];
    const availableQuestions = questionsArray.filter((_, i) => !gameState.usedQuestions[randomType].includes(i));
    
    if (availableQuestions.length === 0) {
        // If all questions have been used, reset and use any question
        gameState.usedQuestions[randomType] = [];
        alert("All questions in this category have been used! Resetting question pool.");
    }
    
    const randomIndex = Math.floor(Math.random() * questionsArray.length);
    gameState.currentQuestion = questionsArray[randomIndex];
    
    // Mark this question as used
    gameState.usedQuestions[randomType].push(randomIndex);
    
    // Show question screen
    gameScreen.style.display = 'none';
    questionScreen.style.display = 'block';
    
    // Display question
    questionText.textContent = gameState.currentQuestion.question;
    
    // Show appropriate answer options
    if (randomType === 'trueFalse') {
        trueFalseButtons.style.display = 'flex';
        multipleChoice.style.display = 'none';
    } else {
        trueFalseButtons.style.display = 'none';
        multipleChoice.style.display = 'grid';
        
        // Set choice buttons text
        gameState.currentQuestion.answers.forEach((answer, i) => {
            choiceButtons[i].textContent = answer;
        });
    }
    
    // Hide result and enable buttons
    answerResult.style.display = 'none';
    continueBtn.style.display = 'none';
    trueBtn.disabled = false;
    falseBtn.disabled = false;
    choiceButtons.forEach(btn => btn.disabled = false);
}

function checkAnswer(userAnswer) {
    const isCorrect = gameState.questionType === 'trueFalse' 
        ? userAnswer === gameState.currentQuestion.correctAnswer
        : userAnswer === gameState.currentQuestion.correct;
    
    // Disable buttons
    trueBtn.disabled = true;
    falseBtn.disabled = true;
    choiceButtons.forEach(btn => btn.disabled = true);
    
    // Show result
    answerResult.style.display = 'block';
    continueBtn.style.display = 'block';
    
    if (isCorrect) {
        answerResult.textContent = "Correct!";
        answerResult.className = 'answer-result correct';
        
        // Award points based on box type
        const box = gameState.currentBox;
        if (box.type === 'points') {
            addPoints(box.value);
            answerResult.textContent += ` +${box.value} points!`;
        } else if (box.type === 'steal') {
            stealPoints(box.value);
            answerResult.textContent += ` Stole ${box.value} points!`;
        } else if (box.type === 'bonus') {
            addPoints(box.value);
            // Bonus: extra turn
            answerResult.textContent += ` +${box.value} points and extra turn!`;
        } else if (box.type === 'risk') {
            // Risk: double or nothing
            const risk = Math.random() > 0.3; // 70% chance to double
            if (risk) {
                addPoints(box.value * 2);
                answerResult.textContent += ` Risk paid off! +${box.value * 2} points!`;
            } else {
                answerResult.textContent += ` Risk failed! No points awarded.`;
            }
        }
    } else {
        answerResult.textContent = "Incorrect!";
        answerResult.className = 'answer-result incorrect';
        
        // For risk boxes, penalize incorrect answers
        if (gameState.currentBox.type === 'risk') {
            const penalty = Math.floor(gameState.currentBox.value / 2);
            if (gameState.currentTeam === "A") {
                gameState.teamA.score = Math.max(0, gameState.teamA.score - penalty);
            } else {
                gameState.teamB.score = Math.max(0, gameState.teamB.score - penalty);
            }
            updateScores();
            answerResult.textContent += ` -${penalty} points!`;
        }
    }
    
    // Mark box as answered
    gameState.answeredBoxes.push(gameState.currentBox.index);
}

function continueToBoard() {
    questionScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    // Switch to next team (unless bonus box was awarded)
    if (gameState.currentBox.type !== 'bonus' || !document.querySelector('.answer-result.correct')) {
        gameState.currentTeam = gameState.currentTeam === "A" ? "B" : "A";
        currentTeamEl.textContent = gameState.currentTeam === "A" ? gameState.teamA.name : gameState.teamB.name;
    }
    
    renderBoxes();
    updateScores();
    
    // Check if all boxes have been answered
    if (gameState.answeredBoxes.length >= 16) {
        endGame();
    }
}

function addPoints(points) {
    if (gameState.currentTeam === "A") {
        gameState.teamA.score += points;
    } else {
        gameState.teamB.score += points;
    }
    updateScores();
}

function stealPoints(points) {
    if (gameState.currentTeam === "A") {
        gameState.teamA.score += points;
        gameState.teamB.score = Math.max(0, gameState.teamB.score - points);
    } else {
        gameState.teamB.score += points;
        gameState.teamA.score = Math.max(0, gameState.teamA.score - points);
    }
    updateScores();
}

function updateScores() {
    teamAPointsEl.textContent = gameState.teamA.score;
    teamBPointsEl.textContent = gameState.teamB.score;
}

function endGame() {
    gameScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    
    // Update final scores
    finalTeamANameEl.textContent = gameState.teamA.name;
    finalTeamBNameEl.textContent = gameState.teamB.name;
    finalTeamAPointsEl.textContent = gameState.teamA.score;
    finalTeamBPointsEl.textContent = gameState.teamB.score;
    
    // Determine winner
    if (gameState.teamA.score > gameState.teamB.score) {
        winnerTextEl.textContent = `${gameState.teamA.name} wins!`;
    } else if (gameState.teamB.score > gameState.teamA.score) {
        winnerTextEl.textContent = `${gameState.teamB.name} wins!`;
    } else {
        winnerTextEl.textContent = "It's a tie!";
    }
}

function resetGame() {
    gameState = {
        teamA: {
            name: teamAInput.value || "Team A",
            score: 0
        },
        teamB: {
            name: teamBInput.value || "Team B",
            score: 0
        },
        currentTeam: "A",
        currentBox: null,
        answeredBoxes: [],
        currentQuestion: null,
        questionType: null,
        usedQuestions: {
            trueFalse: [],
            multipleChoice: []
        }
    };
    
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
}

// Initialize
trueFalseButtons.style.display = 'none';
multipleChoice.style.display = 'none';
continueBtn.style.display = 'none';