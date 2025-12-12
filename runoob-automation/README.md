# 🎯 Runoob Auto-Finish - Playwright Automation

A comprehensive Playwright automation solution for auto-completing tutorials, exercises, and quizzes on [Runoob.com](https://www.runoob.com/).

## 🌟 Features

- **🚀 Auto-Complete Tutorials**: Automatically fill code editors with appropriate templates
- **🧠 Quiz Auto-Answer**: Intelligently answer quiz questions based on context
- **📚 Multi-Language Support**: Templates for HTML, CSS, JavaScript, Python, and more
- **🔄 Batch Processing**: Process multiple tutorials in sequence
- **⚡ Smart Detection**: Automatically detects tutorial type and applies appropriate templates
- **🎨 Modern Templates**: Beautiful, responsive code templates with best practices
- **📱 Mobile-Friendly**: Generated code works across all devices

## 📦 Installation

1. **Clone or download this project**
2. **Install dependencies**:
   ```bash
   cd runoob-automation
   npm install
   ```
3. **Install Playwright browsers**:
   ```bash
   npm run install-browsers
   ```

## 🚀 Usage

### Method 1: Standalone Script

Run the standalone utility script:

```bash
# Run with default demo URLs
node runoob-auto-finish.js

# Run with specific URLs
node runoob-auto-finish.js "https://www.runoob.com/html/html-tutorial.html" "https://www.runoob.com/css/css-tutorial.html"

# Run quiz auto-completion
node runoob-auto-finish.js "https://www.runoob.com/quiz/html-quiz.html"
```

### Method 2: Playwright Test Suite

Run the comprehensive test suite:

```bash
# Run all tests
npm test

# Run tests with browser visible (headed mode)
npm run test:headed

# Run specific test
npx playwright test --grep "Auto-complete HTML"
```

### Method 3: Programmatic Usage

Use the classes in your own Node.js projects:

```javascript
const { RunoobAutoFinishUtility } = require('./runoob-auto-finish.js');

async function example() {
  const utility = new RunoobAutoFinishUtility();
  
  try {
    await utility.initialize(false); // false = show browser
    
    // Auto-complete a single tutorial
    await utility.autoCompleteTutorial('https://www.runoob.com/html/html-tutorial.html');
    
    // Auto-complete a quiz
    await utility.autoCompleteQuiz('https://www.runoob.com/quiz/html-quiz.html');
    
    // Batch process multiple URLs
    const urls = [
      'https://www.runoob.com/html/html-tutorial.html',
      'https://www.runoob.com/css/css-tutorial.html',
      'https://www.runoob.com/js/js-tutorial.html'
    ];
    await utility.batchProcess(urls, 3000); // 3 second delay between requests
    
  } finally {
    await utility.close();
  }
}

example().catch(console.error);
```

## 🎨 Supported Tutorial Types

### HTML Tutorials
- **Auto-generates**: Complete HTML5 documents with modern structure
- **Includes**: Semantic markup, responsive design, accessibility features
- **Features**: Gradient backgrounds, modern CSS, interactive elements

### CSS Tutorials  
- **Auto-generates**: Modern CSS with best practices
- **Includes**: Flexbox/Grid layouts, animations, responsive design
- **Features**: CSS custom properties, modern selectors, mobile-first approach

### JavaScript Tutorials
- **Auto-generates**: ES6+ JavaScript with modern patterns
- **Includes**: Classes, async/await, DOM manipulation, event handling
- **Features**: Error handling, modular code, interactive demos

### Python Tutorials
- **Auto-generates**: Comprehensive Python examples
- **Includes**: OOP, error handling, file operations, data structures
- **Features**: Type hints, docstrings, best practices

### Quiz Auto-Completion
- **Smart Detection**: Recognizes question context and provides appropriate answers
- **Multi-Format**: Supports text inputs, radio buttons, select dropdowns
- **Language Aware**: Handles both English and Chinese questions

## 🛠️ Configuration

### Browser Settings

Modify browser launch options in the utility class:

```javascript
await chromium.launch({ 
  headless: false,        // Set to true for headless mode
  slowMo: 1000,          // Slow down actions for debugging
  args: ['--start-maximized'] // Additional browser arguments
});
```

### Template Customization

Customize code templates by modifying the template methods:

```javascript
getHTMLTemplate() {
  return `<!DOCTYPE html>
<html>
<head>
    <title>Your Custom Template</title>
</head>
<body>
    <h1>Custom Content</h1>
</body>
</html>`;
}
```

### Quiz Answer Customization

Add custom quiz answers:

```javascript
const quizAnswers = {
  'html': ['html', 'HTML', '<html>', 'hypertext markup language'],
  'css': ['css', 'CSS', 'cascading style sheets'],
  'your_topic': ['answer1', 'answer2', 'answer3']
};
```

## 📋 Available Test Cases

1. **Auto-complete HTML tutorial exercise**
2. **Auto-complete CSS tutorial exercise** 
3. **Auto-complete JavaScript tutorial exercise**
4. **Auto-answer quiz questions**
5. **Auto-fill Try It editor**
6. **Auto-complete search functionality**
7. **Complete tutorial workflow**

## 🔧 Advanced Features

### Batch Processing with Custom Delays

```javascript
const urls = [
  'https://www.runoob.com/html/html-tutorial.html',
  'https://www.runoob.com/css/css-tutorial.html'
];

// Process with 5-second delays between requests
await utility.batchProcess(urls, 5000);
```

### Error Handling and Logging

The utility includes comprehensive error handling and logging:

```javascript
try {
  await utility.autoCompleteTutorial(url);
} catch (error) {
  console.error(`❌ Error processing ${url}:`, error.message);
  // Continue with next URL
}
```

### Custom Selectors

Modify selectors to match different page layouts:

```javascript
// Look for different code editor types
const codeAreas = await this.page.locator(
  'textarea, .code-editor, .tryit-editor, #textareaCode, .monaco-editor'
).all();
```

## 🎯 Use Cases

- **📚 Learning Acceleration**: Quickly complete tutorial exercises to focus on understanding
- **🧪 Testing Automation**: Validate tutorial functionality across different browsers
- **📊 Progress Tracking**: Automatically complete courses for progress measurement
- **🔄 Bulk Operations**: Process multiple tutorials efficiently
- **🎓 Educational Tools**: Create automated learning assistants

## ⚠️ Important Notes

- **Respectful Usage**: The script includes delays between requests to be respectful to the server
- **Educational Purpose**: Intended for learning and automation testing, not for cheating
- **Rate Limiting**: Built-in delays prevent overwhelming the target website
- **Error Resilience**: Continues processing even if individual pages fail

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use and modify for your projects.

## 🆘 Troubleshooting

### Common Issues

**Browser not launching:**
```bash
# Reinstall browsers
npx playwright install
```

**Selectors not working:**
- Check if Runoob.com has updated their page structure
- Update selectors in the code accordingly

**Tests failing:**
- Ensure stable internet connection
- Check if target pages are accessible
- Verify Playwright is properly installed

### Debug Mode

Run with debug information:

```bash
# Enable debug logging
DEBUG=pw:api npm test

# Run in headed mode for visual debugging
npm run test:headed
```

## 🌟 Examples

### Quick Start Example

```javascript
const { RunoobAutoFinishUtility } = require('./runoob-auto-finish.js');

(async () => {
  const utility = new RunoobAutoFinishUtility();
  await utility.initialize();
  
  // Complete an HTML tutorial
  await utility.autoCompleteTutorial('https://www.runoob.com/html/html-tutorial.html');
  
  await utility.close();
})();
```

### Batch Processing Example

```javascript
const urls = [
  'https://www.runoob.com/html/html-tutorial.html',
  'https://www.runoob.com/css/css-tutorial.html',
  'https://www.runoob.com/js/js-tutorial.html',
  'https://www.runoob.com/python/python-tutorial.html'
];

const utility = new RunoobAutoFinishUtility();
await utility.initialize();
await utility.batchProcess(urls, 2000); // 2-second delays
await utility.close();
```

---

**Happy Automating! 🚀**

Made with ❤️ using Playwright and modern JavaScript.
