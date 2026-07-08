// Quiz Data for Class 7 Students - Easy Level
const quizData = [
    {
        question: "What sound does a dog make?",
        options: ["Meow", "Bark", "Moo", "Tweet"],
        correct: 1,
        explanation: "Dogs bark to communicate with other dogs and humans. Different barks mean different things!"
    },
    {
        question: "Which animal is known for its long neck?",
        options: ["Zebra", "Giraffe", "Lion", "Elephant"],
        correct: 1,
        explanation: "Giraffes have the longest necks among all animals. They use it to reach leaves on tall trees!"
    },
    {
        question: "How many legs does a dog have?",
        options: ["2", "3", "4", "5"],
        correct: 2,
        explanation: "Dogs have 4 legs which help them run fast and move around easily."
    },
    {
        question: "What do plants need to grow?",
        options: ["Water and rocks", "Sunlight, water, and soil", "Air only", "Ice"],
        correct: 1,
        explanation: "Plants need sunlight for energy, water to survive, and soil to get nutrients."
    },
    {
        question: "Which animal lays eggs?",
        options: ["Cat", "Elephant", "Chicken", "Dog"],
        correct: 2,
        explanation: "Chickens lay eggs. Many birds lay eggs to have babies."
    },
    {
        question: "How many eyes does a human have?",
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "Humans have 2 eyes which help us see the world around us."
    },
    {
        question: "What does a fish use to swim?",
        options: ["Legs", "Wings", "Fins", "Tail only"],
        correct: 2,
        explanation: "Fish have fins that help them move and swim in water. They also use their tail!"
    },
    {
        question: "What do we use to walk and run?",
        options: ["Arms", "Legs", "Head", "Stomach"],
        correct: 1,
        explanation: "Our legs help us walk, run, and jump. We have 2 legs in humans."
    },
    {
        question: "Which animal is the largest?",
        options: ["Elephant", "Lion", "Whale", "Giraffe"],
        correct: 2,
        explanation: "Whales are the largest animals on Earth! They live in the ocean."
    },
    {
        question: "What do humans use to eat food?",
        options: ["Feet", "Mouth", "Nose", "Ears"],
        correct: 1,
        explanation: "We use our mouth to eat and drink. Our mouth has teeth to chew food!"
    }
];

// Global Variables
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Store user's answers for feedback
let isAnswered = false;

// Animal emojis for background
const animals = ['🦁', '🐘', '🦁', '🐦', '🐕', '🐈', '🐵', '🦓', '🦋', '🐠', '🐘', '🐦', '🐕', '🐈', '🐵', '🦓', '🐰'];
const animalClasses = ['lion', 'elephant', 'lion', 'bird', 'dog', 'cat', 'monkey', 'zebra', 'butterfly', 'fish', 'elephant', 'bird', 'dog', 'cat', 'monkey', 'zebra', 'rabbit'];

// Function to play sound based on percentage
function playPercentageSound(percentage) {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    let frequency, duration;
    
    if (percentage === 100) {
        // Perfect score - happy celebratory sound
        playMultiToneSound(audioContext, [800, 1000, 1200], 0.3);
    } else if (percentage >= 80) {
        // Excellent - ascending tones
        playMultiToneSound(audioContext, [600, 800, 1000], 0.25);
    } else if (percentage >= 60) {
        // Good - medium tone
        frequency = 700;
        duration = 0.2;
        playSingleTone(audioContext, frequency, duration);
    } else {
        // Okay - lower tone
        frequency = 500;
        duration = 0.2;
        playSingleTone(audioContext, frequency, duration);
    }
}

function playSingleTone(audioContext, frequency, duration) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playMultiToneSound(audioContext, frequencies, duration) {
    frequencies.forEach((freq, index) => {
        setTimeout(() => {
            playSingleTone(audioContext, freq, duration);
        }, index * (duration * 1000 / 2));
    });
}

// Initialize Quiz
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    isAnswered = false;
    createAnimatedAnimals();
    displayQuestion();
}

// Create animated animals in background
function createAnimatedAnimals() {
    const container = document.getElementById('animalsContainer');
    container.innerHTML = '';
    
    animals.forEach((animal, index) => {
        const animalEl = document.createElement('div');
        animalEl.className = `animal ${animalClasses[index]}`;
        animalEl.textContent = animal;
        
        // Random vertical position
        const randomTop = Math.random() * 80 + 10;
        animalEl.style.top = randomTop + '%';
        
        // Random animation delay
        const delay = Math.random() * 2;
        animalEl.style.animationDelay = delay + 's';
        
        container.appendChild(animalEl);
    });
}

// Display current question
function displayQuestion() {
    const question = quizData[currentQuestionIndex];
    const quizBox = document.getElementById('quizBox');
    
    // Update question text
    document.getElementById('questionText').textContent = question.question;
    
    // Clear previous options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
    
    // Update progress
    updateProgress();
    
    // Hide both buttons initially
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('submitBtn').style.display = 'none';
    isAnswered = false;
}

// Select answer
function selectAnswer(index) {
    if (isAnswered) return;
    
    const question = quizData[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Mark as answered
    isAnswered = true;
    
    // Disable all options
    options.forEach(option => option.disabled = true);
    
    // Show selected option
    options[index].classList.add('selected');
    
    // Store user's answer
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedAnswer: index,
        correctAnswer: question.correct,
        isCorrect: index === question.correct
    });
    
    // Update score
    if (index === question.correct) {
        score++;
    }
    
    // Show appropriate button
    if (currentQuestionIndex < quizData.length - 1) {
        document.getElementById('nextBtn').style.display = 'block';
    } else {
        document.getElementById('submitBtn').style.display = 'block';
    }
}

// Move to next question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        displayQuestion();
    }
}

// Submit Quiz and show all feedback
function submitQuiz() {
    document.getElementById('quizBox').style.display = 'none';
    document.getElementById('resultsBox').style.display = 'block';
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('totalScore').textContent = quizData.length;
    
    const percentage = Math.round((score / quizData.length) * 100);
    document.getElementById('percentageScore').textContent = percentage;
    
    // Play sound based on percentage
    setTimeout(() => {
        playPercentageSound(percentage);
    }, 500);
    
    let message = '';
    
    if (percentage === 100) {
        message = '🎉 Perfect Score! You are a superstar! 🌟 You answered all questions correctly!';
    } else if (percentage >= 80) {
        message = '🌟 Excellent! You know so much about animals and humans! Great job! 🌟';
    } else if (percentage >= 60) {
        message = '😊 Good job! You got most answers right! Keep learning! 📚';
    } else if (percentage >= 40) {
        message = '💪 Nice try! Review the topics and try again! 💪';
    } else {
        message = '📖 Keep practicing! You can do better! 📖';
    }
    
    document.getElementById('resultMessage').textContent = message;
    
    // Generate feedback for all questions
    generateFeedback();
}

// Generate detailed feedback
function generateFeedback() {
    const feedbackContainer = document.getElementById('feedbackContainer');
    feedbackContainer.innerHTML = '';
    
    userAnswers.forEach(answer => {
        const question = quizData[answer.questionIndex];
        const feedbackItem = document.createElement('div');
        feedbackItem.className = `feedback-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionNum = answer.questionIndex + 1;
        const icon = answer.isCorrect ? '✅' : '❌';
        const status = answer.isCorrect ? 'CORRECT' : 'INCORRECT';
        const statusColor = answer.isCorrect ? 'correct' : 'incorrect';
        
        feedbackItem.innerHTML = `
            <div class="feedback-question">${icon} Q${questionNum}: ${question.question}</div>
            <div class="feedback-details"><strong>Your Answer:</strong> ${question.options[answer.selectedAnswer]}</div>
            ${!answer.isCorrect ? `<div class="feedback-details"><strong>Correct Answer:</strong> ${question.options[answer.correctAnswer]}</div>` : ''}
            <div class="feedback-details ${statusColor}"><strong>Status:</strong> ${status}</div>
            <div class="feedback-details" style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;"><strong>💡 Learn:</strong> ${question.explanation}</div>
        `;
        
        feedbackContainer.appendChild(feedbackItem);
    });
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizData.length;
}

// Restart quiz
function restartQuiz() {
    document.getElementById('quizBox').style.display = 'block';
    document.getElementById('resultsBox').style.display = 'none';
    initQuiz();
}

// Start the quiz when page loads
window.addEventListener('load', initQuiz);
