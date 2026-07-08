# 🐾 Animals & Humans Quiz for Class 7 🐾

An interactive, fun, and easy-level quiz application designed for Class 7 students about animals and human beings. Features animated backgrounds with moving animals, sound effects when showing your percentage score, and comprehensive feedback after completing all questions!

## Features

✨ **Easy-Level Interactive Quiz**
- 10 simple and fun questions suitable for Class 7 students
- Topics about animal characteristics, sounds, body parts, and basic biology
- Progress bar showing quiz completion
- Selected option highlighting (no immediate feedback during quiz)
- Submit button at the end instead of immediate answers

🎨 **Animated Background with Animals**
- Moving animals continuously traverse the background
- Various animal emojis (lions, elephants, birds, dogs, cats, monkeys, zebras, butterflies, fish, rabbits)
- Smooth CSS animations with different speeds
- Creates a fun and engaging learning environment

🔊 **Sound Effects**
- Celebratory sounds play when your percentage score is revealed
- Different tones for different score levels:
  - **Perfect Score (100%)**: Happy celebratory multi-tone sound 🎉
  - **Excellent (80-99%)**: Ascending musical tones 🌟
  - **Good (60-79%)**: Medium-pitched positive sound 😊
  - **Below 60%**: Encouraging lower-tone sound 💪

📊 **Comprehensive Feedback System**
- **Detailed Question Review**: After submitting the quiz, students see:
  - Each question with their selected answer
  - Correct answer (if they were wrong)
  - Status (Correct ✅ or Incorrect ❌)
  - Simple and easy-to-understand explanation for every question
- Performance-based feedback messages
- Score summary with percentage
- Ability to review all answers before restarting

🎯 **User-Friendly Design**
- Clean, modern UI with vibrant gradient backgrounds
- Responsive design for mobile and desktop
- Smooth transitions and animations
- Easy restart functionality
- Large, readable text suitable for students

## Easy Quiz Topics

**Simple Animal Facts:**
- Animal sounds (what sound does a dog make?)
- Animal characteristics (giraffe's long neck)
- Number of legs animals have
- Types of animals and their babies

**Basic Human Biology:**
- Number of eyes and legs
- Body parts used for different functions
- Simple eating and drinking facts

**Simple Nature:**
- What plants need to grow
- How fish swim
- Largest animals

## How to Use

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Answer all 10 questions by clicking on options
4. Your selected answer gets highlighted (no feedback yet!)
5. Click "Submit Quiz" after the last question
6. Hear the sound effect as your percentage appears! 🔊
7. View your score, performance message, and detailed feedback for each question
8. Click "Restart Quiz" to try again

## Files

- **index.html** - Main HTML structure with feedback section and audio elements
- **styles.css** - Styling, animations, and transitions for quiz and background
- **script.js** - Quiz logic, sound generation, feedback generation, and interactivity
- **README.md** - This file

## Technology Used

- HTML5
- CSS3 (Animations, Gradients, Grid)
- Vanilla JavaScript (ES6)
- Web Audio API for dynamic sound generation
- No external dependencies required

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

**Note:** Sound effects require user interaction to work (click somewhere on the page first if sound doesn't play on first submission)

## Quiz Structure

### During Quiz
- Simple, easy-to-understand questions
- One question at a time
- Selected option is highlighted but no feedback is given
- Students can see progress bar
- No indication of correct/incorrect answers until submission

### After Submission
- Overall score and percentage
- Sound effect plays with the percentage display! 🔊
- Performance message based on percentage
- Detailed question-by-question review including:
  - Question number and text
  - Student's selected answer
  - Correct answer (if wrong)
  - Status indicator (✅/❌)
  - Simple explanation for learning

## Sound Effects

The quiz uses Web Audio API to generate different tones:

- **100% Score**: Celebratory triple-tone ascending melody (800Hz → 1000Hz → 1200Hz)
- **80-99%**: Ascending tones (600Hz → 800Hz → 1000Hz)
- **60-79%**: Single positive tone (700Hz)
- **Below 60%**: Encouraging lower tone (500Hz)

All sounds play about 0.5 seconds after the results page appears for better user experience.

## Performance Messages

- **100%** - Perfect Score! 🎉
- **80-99%** - Excellent! 🌟
- **60-79%** - Good job! 😊
- **40-59%** - Nice try! 💪
- **Below 40%** - Keep practicing! 📖

## Customization

You can easily customize the quiz:

1. **Add more questions** - Edit the `quizData` array in `script.js`
2. **Change animals** - Modify the `animals` array with different emojis
3. **Adjust colors** - Edit the gradient colors in `styles.css`
4. **Change animation speeds** - Modify the animation duration values in `styles.css`
5. **Modify sound frequencies** - Edit the frequency values in `playPercentageSound()` function

## Question Structure

Each question object in `script.js` contains:
```javascript
{
    question: "Question text here?",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correct: 1,  // Index of correct option (0-3)
    explanation: "Simple explanation for students..."
}
```

## License

This project is open source and available for educational purposes.

## Author

Created with ❤️ by Prajwala for Class 7 Students

---

Enjoy this fun and interactive quiz! Test your knowledge about animals and human beings while listening to cool sound effects! 🐾🧠🔊

**Remember:** Learning should be fun! 🎉
