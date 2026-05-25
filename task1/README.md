# Interactive Quiz Application

A clean, professional quiz application built with vanilla HTML, CSS, and JavaScript. Perfect for demonstrating frontend development skills.

## Features

- **Dynamic Landing Screen**: Clean welcome page with start button
- **Timer Mechanism**: 15-second countdown per question with visual warning
- **Progress Tracking**: Real-time progress bar and question counter
- **Instant Feedback**: Color-coded correct/incorrect answers with messages
- **Results Screen**: Final score display with performance-based messaging
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Soft shadows, rounded corners, and smooth transitions

## How to Run

Simply open `index.html` in your web browser. No build process or dependencies required.

```bash
# Option 1: Double-click index.html
# Option 2: Use a local server
npx serve .
```

## Project Structure

```
task1/
├── index.html    # Main HTML structure with semantic tags
├── style.css     # Modern styling with CSS variables
├── script.js     # Quiz logic and state management
└── README.md     # This file
```

## Technical Highlights

- **Modular Architecture**: Separated concerns across HTML, CSS, and JS
- **State Management**: Clean array-based question storage
- **ES6+ Features**: Arrow functions, template literals, const/let
- **CSS Variables**: Consistent color palette for easy theming
- **Semantic HTML**: Proper use of main, section, header tags
- **Accessibility**: Keyboard navigation and clear visual feedback

## Quiz Content

The quiz includes 5 questions covering:
- HTML fundamentals
- CSS properties
- JavaScript syntax
- Array methods
- DOM concepts

## Customization

To add or modify questions, edit the `quizQuestions` array in `script.js`:

```javascript
const quizQuestions = [
    {
        question: "Your question here?",
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: 0 // Index of correct option
    },
    // Add more questions...
];
```

To customize colors, modify the CSS variables in `style.css`:


```css
:root {
    --primary-color: #6366f1;
    --success-color: #22c55e;
    --danger-color: #ef4444;
    /* ... */
}
```

## Browser Support

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT License - Feel free to use this project for learning and portfolio purposes.
