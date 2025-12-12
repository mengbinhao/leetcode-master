#!/usr/bin/env node

/**
 * 🎯 Runoob Auto-Finish Example
 * 
 * This example demonstrates how to use the Runoob Auto-Finish utility
 * to automatically complete tutorials and quizzes on Runoob.com
 */

const { RunoobAutoFinishUtility } = require('./runoob-auto-finish.js');

async function runExample() {
  console.log('🚀 Starting Runoob Auto-Finish Example\n');
  
  const utility = new RunoobAutoFinishUtility();
  
  try {
    // Initialize with visible browser (set to true for headless)
    await utility.initialize(false);
    
    console.log('📚 Example 1: Auto-complete HTML Tutorial');
    await utility.autoCompleteTutorial('https://www.runoob.com/html/html-tutorial.html');
    
    console.log('\n⏳ Waiting 3 seconds before next example...\n');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('🎨 Example 2: Auto-complete CSS Tutorial');
    await utility.autoCompleteTutorial('https://www.runoob.com/css/css-tutorial.html');
    
    console.log('\n⏳ Waiting 3 seconds before next example...\n');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('⚡ Example 3: Auto-complete JavaScript Tutorial');
    await utility.autoCompleteTutorial('https://www.runoob.com/js/js-tutorial.html');
    
    console.log('\n⏳ Waiting 3 seconds before quiz example...\n');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('🧠 Example 4: Auto-complete HTML Quiz');
    await utility.autoCompleteQuiz('https://www.runoob.com/quiz/html-quiz.html');
    
    console.log('\n🎉 All examples completed successfully!');
    
  } catch (error) {
    console.error('❌ Error running example:', error.message);
  } finally {
    await utility.close();
    console.log('\n✅ Example finished. Browser closed.');
  }
}

async function runBatchExample() {
  console.log('🔄 Starting Batch Processing Example\n');
  
  const utility = new RunoobAutoFinishUtility();
  
  try {
    await utility.initialize(false);
    
    // Define multiple URLs to process
    const tutorialUrls = [
      'https://www.runoob.com/html/html-tutorial.html',
      'https://www.runoob.com/css/css-tutorial.html',
      'https://www.runoob.com/js/js-tutorial.html'
    ];
    
    console.log(`📖 Processing ${tutorialUrls.length} tutorials in batch mode...`);
    
    // Process all URLs with 2-second delays between each
    await utility.batchProcess(tutorialUrls, 2000);
    
    console.log('\n🎉 Batch processing completed!');
    
  } catch (error) {
    console.error('❌ Error in batch processing:', error.message);
  } finally {
    await utility.close();
    console.log('\n✅ Batch example finished. Browser closed.');
  }
}

async function runCustomExample() {
  console.log('🛠️ Starting Custom Configuration Example\n');
  
  const utility = new RunoobAutoFinishUtility();
  
  try {
    // Initialize with custom settings
    await utility.initialize(false);
    
    // Navigate to a tutorial page
    await utility.page.goto('https://www.runoob.com/html/html-tutorial.html');
    await utility.page.waitForLoadState('networkidle');
    
    console.log('📝 Filling custom HTML template...');
    
    // Use custom HTML template
    const customTemplate = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎯 Custom Auto-Completion Example</title>
    <style>
        body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
            color: white;
            padding: 40px;
            text-align: center;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 20px;
            backdrop-filter: blur(10px);
        }
        .emoji { font-size: 3em; margin: 20px 0; }
        .message { font-size: 1.2em; margin: 15px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="emoji">🎉</div>
        <h1>Custom Auto-Completion Success!</h1>
        <div class="message">
            This is a custom template created by the Runoob Auto-Finish utility!
        </div>
        <div class="message">
            ✨ Features: Modern design, responsive layout, beautiful gradients
        </div>
        <div class="message">
            🚀 Generated automatically with Playwright automation
        </div>
    </div>
    
    <script>
        console.log('🎯 Custom template loaded successfully!');
        
        // Add some interactivity
        document.addEventListener('click', function() {
            document.querySelector('.emoji').textContent = 
                ['🎉', '🚀', '✨', '🎯', '💫'][Math.floor(Math.random() * 5)];
        });
        
        console.log('👆 Click anywhere to change the emoji!');
    </script>
</body>
</html>`;
    
    // Fill the template
    await utility.fillCodeAreas(customTemplate);
    
    // Try to run the code
    await utility.runCode();
    
    console.log('✅ Custom template applied successfully!');
    console.log('🖱️ You can interact with the page in the browser');
    
    // Wait a bit to see the result
    await new Promise(resolve => setTimeout(resolve, 5000));
    
  } catch (error) {
    console.error('❌ Error in custom example:', error.message);
  } finally {
    await utility.close();
    console.log('\n✅ Custom example finished. Browser closed.');
  }
}

// Main function to run examples
async function main() {
  const args = process.argv.slice(2);
  const exampleType = args[0] || 'basic';
  
  console.log('🎯 Runoob Auto-Finish Examples');
  console.log('================================\n');
  
  switch (exampleType) {
    case 'basic':
      console.log('Running basic examples...\n');
      await runExample();
      break;
      
    case 'batch':
      console.log('Running batch processing example...\n');
      await runBatchExample();
      break;
      
    case 'custom':
      console.log('Running custom configuration example...\n');
      await runCustomExample();
      break;
      
    case 'all':
      console.log('Running all examples...\n');
      await runExample();
      console.log('\n' + '='.repeat(50) + '\n');
      await runBatchExample();
      console.log('\n' + '='.repeat(50) + '\n');
      await runCustomExample();
      break;
      
    default:
      console.log('Available examples:');
      console.log('  node example.js basic   - Run basic examples');
      console.log('  node example.js batch   - Run batch processing example');
      console.log('  node example.js custom  - Run custom configuration example');
      console.log('  node example.js all     - Run all examples');
      break;
  }
  
  console.log('\n🎉 Examples completed! Thank you for trying Runoob Auto-Finish!');
}

// Run the main function
if (require.main === module) {
  main().catch(error => {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  });
}

module.exports = {
  runExample,
  runBatchExample,
  runCustomExample
};
