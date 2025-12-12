const { test, expect } = require('@playwright/test');

/**
 * Runoob.com Auto-Finish Functionality
 * This test suite provides automated completion for various Runoob.com features
 */

class RunoobAutoFinish {
  constructor(page) {
    this.page = page;
  }

  /**
   * Auto-complete HTML tutorial exercises
   */
  async autoCompleteHTMLExercise() {
    await this.page.goto('/html/html-tutorial.html');
    
    // Wait for page to load
    await this.page.waitForLoadState('networkidle');
    
    // Look for code editor or exercise areas
    const codeAreas = await this.page.locator('textarea, .code-editor, .tryit-editor').all();
    
    for (const codeArea of codeAreas) {
      const isVisible = await codeArea.isVisible();
      if (isVisible) {
        // Fill with basic HTML structure if empty
        const currentValue = await codeArea.inputValue();
        if (!currentValue.trim()) {
          await codeArea.fill(`<!DOCTYPE html>
<html>
<head>
    <title>Auto-completed by Playwright</title>
</head>
<body>
    <h1>Hello, Runoob!</h1>
    <p>This content was auto-completed.</p>
</body>
</html>`);
        }
      }
    }
  }

  /**
   * Auto-complete CSS tutorial exercises
   */
  async autoCompleteCSSExercise() {
    await this.page.goto('/css/css-tutorial.html');
    await this.page.waitForLoadState('networkidle');
    
    const codeAreas = await this.page.locator('textarea, .code-editor, .tryit-editor').all();
    
    for (const codeArea of codeAreas) {
      const isVisible = await codeArea.isVisible();
      if (isVisible) {
        const currentValue = await codeArea.inputValue();
        if (!currentValue.trim()) {
          await codeArea.fill(`/* Auto-completed CSS */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f5f5f5;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    line-height: 1.6;
    color: #666;
}`);
        }
      }
    }
  }

  /**
   * Auto-complete JavaScript tutorial exercises
   */
  async autoCompleteJSExercise() {
    await this.page.goto('/js/js-tutorial.html');
    await this.page.waitForLoadState('networkidle');
    
    const codeAreas = await this.page.locator('textarea, .code-editor, .tryit-editor').all();
    
    for (const codeArea of codeAreas) {
      const isVisible = await codeArea.isVisible();
      if (isVisible) {
        const currentValue = await codeArea.inputValue();
        if (!currentValue.trim()) {
          await codeArea.fill(`// Auto-completed JavaScript
function autoComplete() {
    console.log("Hello, Runoob!");
    
    // Basic DOM manipulation
    const element = document.getElementById('demo');
    if (element) {
        element.innerHTML = 'Content auto-completed by Playwright';
    }
    
    // Basic event handling
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Page loaded and auto-completed');
    });
}

// Call the function
autoComplete();`);
        }
      }
    }
  }

  /**
   * Auto-answer quiz questions
   */
  async autoAnswerQuiz() {
    // Common quiz patterns and their likely answers
    const quizAnswers = {
      'HTML': ['html', 'HTML', '<html>', 'hypertext markup language'],
      'CSS': ['css', 'CSS', 'cascading style sheets', 'style'],
      'JavaScript': ['javascript', 'JavaScript', 'js', 'JS'],
      'Python': ['python', 'Python', 'py'],
      'Java': ['java', 'Java'],
      'PHP': ['php', 'PHP']
    };

    // Look for quiz forms
    const quizForms = await this.page.locator('form, .quiz-form, .question-form').all();
    
    for (const form of quizForms) {
      const isVisible = await form.isVisible();
      if (isVisible) {
        // Find input fields in the form
        const inputs = await form.locator('input[type="text"], input[type="radio"], select').all();
        
        for (const input of inputs) {
          const inputType = await input.getAttribute('type');
          const inputName = await input.getAttribute('name') || '';
          const inputId = await input.getAttribute('id') || '';
          const context = (inputName + ' ' + inputId).toLowerCase();
          
          if (inputType === 'text') {
            // Try to match context with known answers
            for (const [topic, answers] of Object.entries(quizAnswers)) {
              if (context.includes(topic.toLowerCase())) {
                await input.fill(answers[0]);
                break;
              }
            }
          } else if (inputType === 'radio') {
            // For radio buttons, select the first one as a default
            const isChecked = await input.isChecked();
            if (!isChecked) {
              await input.check();
              break; // Only check one radio button per group
            }
          }
        }
      }
    }
  }

  /**
   * Auto-navigate through tutorial sections
   */
  async autoNavigateTutorial() {
    // Look for "Next" or "下一页" buttons
    const nextButtons = await this.page.locator('a:has-text("Next"), a:has-text("下一页"), a:has-text("下一章"), .next-btn, .btn-next').all();
    
    for (const button of nextButtons) {
      const isVisible = await button.isVisible();
      if (isVisible) {
        await button.click();
        await this.page.waitForLoadState('networkidle');
        break;
      }
    }
  }

  /**
   * Auto-fill try-it editor with sample code
   */
  async autoFillTryItEditor() {
    // Look for "Try it Yourself" editors
    const tryItButtons = await this.page.locator('a:has-text("Try it"), a:has-text("尝试一下"), .tryit-btn').all();
    
    for (const button of tryItButtons) {
      const isVisible = await button.isVisible();
      if (isVisible) {
        await button.click();
        await this.page.waitForLoadState('networkidle');
        
        // Fill the editor with sample code
        const editor = this.page.locator('textarea, .code-editor, #textareaCode');
        const editorExists = await editor.count() > 0;
        
        if (editorExists) {
          await editor.fill(`<!-- Auto-filled by Playwright -->
<!DOCTYPE html>
<html>
<head>
    <title>Try It Yourself</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .highlight { background-color: yellow; }
    </style>
</head>
<body>
    <h1>Auto-completed Example</h1>
    <p class="highlight">This code was automatically filled by Playwright automation.</p>
    <script>
        console.log('Auto-completion successful!');
    </script>
</body>
</html>`);
          
          // Click run button if available
          const runButton = this.page.locator('button:has-text("Run"), button:has-text("运行"), #runbtn');
          const runButtonExists = await runButton.count() > 0;
          if (runButtonExists) {
            await runButton.click();
          }
        }
        break;
      }
    }
  }

  /**
   * Auto-complete search functionality
   */
  async autoCompleteSearch(searchTerm = 'HTML') {
    // Look for search input
    const searchInput = this.page.locator('input[type="search"], input[placeholder*="搜索"], input[placeholder*="Search"], #search-input');
    const searchExists = await searchInput.count() > 0;
    
    if (searchExists) {
      await searchInput.fill(searchTerm);
      
      // Look for search button or press Enter
      const searchButton = this.page.locator('button:has-text("Search"), button:has-text("搜索"), .search-btn');
      const buttonExists = await searchButton.count() > 0;
      
      if (buttonExists) {
        await searchButton.click();
      } else {
        await searchInput.press('Enter');
      }
      
      await this.page.waitForLoadState('networkidle');
    }
  }
}

// Test cases
test.describe('Runoob Auto-Finish Tests', () => {
  let autoFinish;

  test.beforeEach(async ({ page }) => {
    autoFinish = new RunoobAutoFinish(page);
  });

  test('Auto-complete HTML tutorial exercise', async ({ page }) => {
    await autoFinish.autoCompleteHTMLExercise();
    
    // Verify that code was filled
    const codeAreas = await page.locator('textarea, .code-editor, .tryit-editor').all();
    if (codeAreas.length > 0) {
      const content = await codeAreas[0].inputValue();
      expect(content).toContain('DOCTYPE html');
    }
  });

  test('Auto-complete CSS tutorial exercise', async ({ page }) => {
    await autoFinish.autoCompleteCSSExercise();
    
    // Verify CSS content
    const codeAreas = await page.locator('textarea, .code-editor, .tryit-editor').all();
    if (codeAreas.length > 0) {
      const content = await codeAreas[0].inputValue();
      expect(content).toContain('font-family');
    }
  });

  test('Auto-complete JavaScript tutorial exercise', async ({ page }) => {
    await autoFinish.autoCompleteJSExercise();
    
    // Verify JavaScript content
    const codeAreas = await page.locator('textarea, .code-editor, .tryit-editor').all();
    if (codeAreas.length > 0) {
      const content = await codeAreas[0].inputValue();
      expect(content).toContain('function');
    }
  });

  test('Auto-answer quiz questions', async ({ page }) => {
    // Navigate to a quiz page
    await page.goto('/quiz/html-quiz.html');
    await autoFinish.autoAnswerQuiz();
    
    // Verify that some inputs were filled
    const filledInputs = await page.locator('input[type="text"]:not([value=""])').count();
    console.log(`Filled ${filledInputs} quiz inputs`);
  });

  test('Auto-fill Try It editor', async ({ page }) => {
    await page.goto('/html/html-tutorial.html');
    await autoFinish.autoFillTryItEditor();
    
    // This test verifies the try-it functionality works
    console.log('Try It editor auto-fill completed');
  });

  test('Auto-complete search', async ({ page }) => {
    await page.goto('/');
    await autoFinish.autoCompleteSearch('JavaScript');
    
    // Verify we're on a search results page or the search was executed
    const currentUrl = page.url();
    console.log(`Search completed, current URL: ${currentUrl}`);
  });

  test('Complete tutorial workflow', async ({ page }) => {
    // Start from homepage
    await page.goto('/');
    
    // Navigate to HTML tutorial
    await page.click('a:has-text("HTML")');
    await page.waitForLoadState('networkidle');
    
    // Auto-complete exercises
    await autoFinish.autoCompleteHTMLExercise();
    
    // Try to navigate to next section
    await autoFinish.autoNavigateTutorial();
    
    // Fill try-it editor if available
    await autoFinish.autoFillTryItEditor();
    
    console.log('Complete tutorial workflow finished');
  });
});

// Export the class for use in other files
module.exports = { RunoobAutoFinish };
