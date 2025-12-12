const { chromium } = require('playwright');

/**
 * Standalone Runoob Auto-Finish Utility
 * This script can be run independently to auto-complete Runoob.com tutorials
 */

class RunoobAutoFinishUtility {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async initialize(headless = false) {
    this.browser = await chromium.launch({ 
      headless,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    this.page = await this.browser.newPage();
    
    // Set user agent to avoid detection
    await this.page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
    
    console.log('🚀 Runoob Auto-Finish initialized');
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log('✅ Browser closed');
    }
  }

  /**
   * Auto-complete a specific tutorial by URL
   */
  async autoCompleteTutorial(tutorialUrl) {
    console.log(`📚 Starting auto-completion for: ${tutorialUrl}`);
    
    await this.page.goto(tutorialUrl);
    await this.page.waitForLoadState('networkidle');
    
    // Detect tutorial type based on URL
    let codeTemplate = '';
    if (tutorialUrl.includes('/html/')) {
      codeTemplate = this.getHTMLTemplate();
    } else if (tutorialUrl.includes('/css/')) {
      codeTemplate = this.getCSSTemplate();
    } else if (tutorialUrl.includes('/js/')) {
      codeTemplate = this.getJSTemplate();
    } else if (tutorialUrl.includes('/python/')) {
      codeTemplate = this.getPythonTemplate();
    } else {
      codeTemplate = this.getGenericTemplate();
    }
    
    // Fill code areas
    await this.fillCodeAreas(codeTemplate);
    
    // Try to run the code if possible
    await this.runCode();
    
    console.log('✅ Tutorial auto-completion finished');
  }

  /**
   * Auto-complete quiz questions
   */
  async autoCompleteQuiz(quizUrl) {
    console.log(`🧠 Starting quiz auto-completion for: ${quizUrl}`);
    
    await this.page.goto(quizUrl);
    await this.page.waitForLoadState('networkidle');
    
    // Answer quiz questions
    await this.answerQuizQuestions();
    
    // Submit if possible
    await this.submitQuiz();
    
    console.log('✅ Quiz auto-completion finished');
  }

  /**
   * Batch process multiple tutorials
   */
  async batchProcess(urls, delayMs = 2000) {
    console.log(`🔄 Starting batch processing of ${urls.length} URLs`);
    
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      console.log(`\n📖 Processing ${i + 1}/${urls.length}: ${url}`);
      
      try {
        if (url.includes('/quiz/')) {
          await this.autoCompleteQuiz(url);
        } else {
          await this.autoCompleteTutorial(url);
        }
        
        // Wait between requests to be respectful
        if (i < urls.length - 1) {
          console.log(`⏳ Waiting ${delayMs}ms before next tutorial...`);
          await this.page.waitForTimeout(delayMs);
        }
      } catch (error) {
        console.error(`❌ Error processing ${url}:`, error.message);
      }
    }
    
    console.log('\n🎉 Batch processing completed!');
  }

  // Template methods
  getHTMLTemplate() {
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Auto-completed HTML Example</title>
    <style>
        body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 15px;
            backdrop-filter: blur(10px);
        }
        h1 { text-align: center; margin-bottom: 30px; }
        .feature { margin: 20px 0; padding: 15px; background: rgba(255, 255, 255, 0.1); border-radius: 8px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎯 Runoob Auto-Completion Success!</h1>
        <div class="feature">
            <h3>✨ 自动完成功能</h3>
            <p>这个HTML页面是由Playwright自动生成的，展示了自动完成功能的强大能力。</p>
        </div>
        <div class="feature">
            <h3>🚀 现代化设计</h3>
            <p>使用了渐变背景、毛玻璃效果和响应式设计。</p>
        </div>
        <div class="feature">
            <h3>📱 移动端适配</h3>
            <p>完全适配移动设备，提供最佳的用户体验。</p>
        </div>
    </div>
    
    <script>
        console.log('🎉 HTML auto-completion successful!');
        document.addEventListener('DOMContentLoaded', function() {
            console.log('📄 Page loaded and ready');
        });
    </script>
</body>
</html>`;
  }

  getCSSTemplate() {
    return `/* 🎨 Auto-completed CSS by Playwright */

/* 重置样式 */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* 主体样式 */
body {
    font-family: 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
    min-height: 100vh;
}

/* 容器样式 */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

/* 标题样式 */
h1, h2, h3 {
    margin-bottom: 1rem;
    color: #2d3436;
}

h1 {
    font-size: 2.5rem;
    text-align: center;
    color: white;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

/* 卡片样式 */
.card {
    background: white;
    border-radius: 15px;
    padding: 30px;
    margin: 20px 0;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

/* 按钮样式 */
.btn {
    display: inline-block;
    padding: 12px 24px;
    background: linear-gradient(45deg, #00b894, #00cec9);
    color: white;
    text-decoration: none;
    border-radius: 25px;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
    font-size: 16px;
}

.btn:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

/* 响应式设计 */
@media (max-width: 768px) {
    .container {
        padding: 10px;
    }
    
    h1 {
        font-size: 2rem;
    }
    
    .card {
        padding: 20px;
    }
}

/* 动画效果 */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in {
    animation: fadeInUp 0.6s ease-out;
}`;
  }

  getJSTemplate() {
    return `// 🚀 Auto-completed JavaScript by Playwright

// 现代化的JavaScript自动完成示例
class RunoobAutoComplete {
    constructor() {
        this.initialized = false;
        this.features = [
            '自动完成功能',
            '现代ES6+语法',
            '响应式设计',
            '动画效果',
            '错误处理'
        ];
        this.init();
    }

    // 初始化方法
    async init() {
        try {
            console.log('🎯 Runoob Auto-Complete 初始化中...');
            
            // 等待DOM加载完成
            if (document.readyState === 'loading') {
                await new Promise(resolve => {
                    document.addEventListener('DOMContentLoaded', resolve);
                });
            }
            
            this.setupUI();
            this.bindEvents();
            this.startAnimations();
            
            this.initialized = true;
            console.log('✅ 初始化完成!');
        } catch (error) {
            console.error('❌ 初始化失败:', error);
        }
    }

    // 设置用户界面
    setupUI() {
        // 创建主容器
        const container = this.createElement('div', {
            className: 'auto-complete-container',
            innerHTML: \`
                <h1>🎉 JavaScript 自动完成成功!</h1>
                <div class="features-grid">
                    \${this.features.map(feature => \`
                        <div class="feature-card">
                            <h3>✨ \${feature}</h3>
                            <p>这是一个自动生成的功能展示</p>
                        </div>
                    \`).join('')}
                </div>
                <button class="demo-btn">点击测试</button>
            \`
        });

        // 添加样式
        this.addStyles();
        
        // 插入到页面
        document.body.appendChild(container);
    }

    // 绑定事件
    bindEvents() {
        const btn = document.querySelector('.demo-btn');
        if (btn) {
            btn.addEventListener('click', () => this.handleDemoClick());
        }

        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.showSuccess('快捷键触发成功! 🎯');
            }
        });
    }

    // 处理演示按钮点击
    handleDemoClick() {
        this.showSuccess('按钮点击成功! 🚀');
        this.animateFeatures();
    }

    // 显示成功消息
    showSuccess(message) {
        const toast = this.createElement('div', {
            className: 'toast success',
            textContent: message
        });

        document.body.appendChild(toast);
        
        // 自动移除
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // 动画效果
    animateFeatures() {
        const cards = document.querySelectorAll('.feature-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }

    // 启动动画
    startAnimations() {
        const cards = document.querySelectorAll('.feature-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = \`\${index * 0.1}s\`;
            card.classList.add('fade-in');
        });
    }

    // 创建元素辅助方法
    createElement(tag, options = {}) {
        const element = document.createElement(tag);
        Object.assign(element, options);
        return element;
    }

    // 添加样式
    addStyles() {
        const style = document.createElement('style');
        style.textContent = \`
            .auto-complete-container {
                max-width: 800px;
                margin: 20px auto;
                padding: 20px;
                font-family: 'Microsoft YaHei', Arial, sans-serif;
            }
            .features-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin: 30px 0;
            }
            .feature-card {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 15px;
                transition: transform 0.3s ease;
            }
            .demo-btn {
                background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .demo-btn:hover {
                transform: scale(1.05);
            }
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                background: #00b894;
                color: white;
                border-radius: 8px;
                z-index: 1000;
                animation: slideIn 0.3s ease;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
            }
            .fade-in {
                animation: fadeInUp 0.6s ease-out forwards;
            }
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        \`;
        document.head.appendChild(style);
    }
}

// 实例化并运行
const autoComplete = new RunoobAutoComplete();

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RunoobAutoComplete;
}

console.log('🎉 JavaScript auto-completion loaded successfully!');`;
  }

  getPythonTemplate() {
    return `# 🐍 Auto-completed Python by Playwright

import datetime
import random

class RunoobAutoComplete:
    """
    Runoob Python 自动完成示例类
    展示了Python的各种特性和最佳实践
    """
    
    def __init__(self):
        self.name = "Runoob Auto-Complete"
        self.version = "1.0.0"
        self.features = [
            "面向对象编程",
            "异常处理",
            "文件操作",
            "数据结构",
            "函数式编程"
        ]
        print(f"🚀 {self.name} v{self.version} 初始化成功!")
    
    def demonstrate_basics(self):
        """演示Python基础语法"""
        print("\\n📚 Python 基础语法演示:")
        
        # 变量和数据类型
        numbers = [1, 2, 3, 4, 5]
        text = "Hello, Runoob!"
        is_complete = True
        
        print(f"数字列表: {numbers}")
        print(f"文本: {text}")
        print(f"布尔值: {is_complete}")
        
        # 列表推导式
        squares = [x**2 for x in numbers]
        print(f"平方数: {squares}")
        
        # 字典操作
        info = {
            "platform": "Runoob",
            "language": "Python",
            "auto_completed": True
        }
        print(f"信息字典: {info}")
    
    def demonstrate_functions(self):
        """演示函数定义和使用"""
        print("\\n🔧 函数演示:")
        
        def fibonacci(n):
            """生成斐波那契数列"""
            if n <= 1:
                return n
            return fibonacci(n-1) + fibonacci(n-2)
        
        # 生成斐波那契数列
        fib_sequence = [fibonacci(i) for i in range(8)]
        print(f"斐波那契数列: {fib_sequence}")
        
        # Lambda函数
        multiply = lambda x, y: x * y
        print(f"Lambda函数结果: {multiply(6, 7)}")
    
    def demonstrate_classes(self):
        """演示类和对象"""
        print("\\n🏗️ 面向对象编程演示:")
        
        class Student:
            def __init__(self, name, age):
                self.name = name
                self.age = age
                self.courses = []
            
            def add_course(self, course):
                self.courses.append(course)
                return f"{self.name} 已添加课程: {course}"
            
            def __str__(self):
                return f"学生: {self.name}, 年龄: {self.age}, 课程: {', '.join(self.courses)}"
        
        # 创建学生对象
        student = Student("小明", 20)
        print(student.add_course("Python编程"))
        print(student.add_course("数据结构"))
        print(student)
    
    def demonstrate_error_handling(self):
        """演示异常处理"""
        print("\\n⚠️ 异常处理演示:")
        
        try:
            # 模拟可能出错的操作
            result = 10 / random.choice([1, 2, 0])
            print(f"计算结果: {result}")
        except ZeroDivisionError:
            print("❌ 捕获到除零错误!")
        except Exception as e:
            print(f"❌ 其他错误: {e}")
        else:
            print("✅ 计算成功完成!")
        finally:
            print("🔄 异常处理演示结束")
    
    def demonstrate_file_operations(self):
        """演示文件操作"""
        print("\\n📁 文件操作演示:")
        
        filename = "runoob_auto_complete.txt"
        content = f"""
Runoob Auto-Complete 演示文件
生成时间: {datetime.datetime.now()}
特性列表:
{chr(10).join(f"- {feature}" for feature in self.features)}
        """.strip()
        
        try:
            # 写入文件
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ 文件 {filename} 写入成功!")
            
            # 读取文件
            with open(filename, 'r', encoding='utf-8') as f:
                file_content = f.read()
            print(f"📖 文件内容:\\n{file_content}")
            
        except IOError as e:
            print(f"❌ 文件操作错误: {e}")
    
    def run_demo(self):
        """运行完整演示"""
        print(f"\\n🎯 开始 {self.name} 完整演示\\n" + "="*50)
        
        self.demonstrate_basics()
        self.demonstrate_functions()
        self.demonstrate_classes()
        self.demonstrate_error_handling()
        self.demonstrate_file_operations()
        
        print("\\n" + "="*50)
        print("🎉 Python 自动完成演示结束!")
        print("💡 这个脚本展示了Python的核心特性和最佳实践")

# 主程序入口
if __name__ == "__main__":
    # 创建并运行演示
    demo = RunoobAutoComplete()
    demo.run_demo()
    
    print("\\n🚀 Runoob Python 自动完成脚本执行完毕!")`;
  }

  getGenericTemplate() {
    return `// 🌟 Generic Auto-completed Code by Playwright

/*
 * 通用自动完成模板
 * 适用于各种编程语言和教程
 */

console.log("🎯 Runoob 自动完成功能启动!");

// 基础变量定义
const autoCompleteInfo = {
    platform: "Runoob.com",
    tool: "Playwright",
    timestamp: new Date().toISOString(),
    success: true
};

// 显示完成信息
console.log("✅ 自动完成信息:", autoCompleteInfo);

// 模拟代码执行
function simulateExecution() {
    console.log("🔄 模拟代码执行中...");
    
    setTimeout(() => {
        console.log("🎉 代码执行完成!");
    }, 1000);
}

// 执行模拟
simulateExecution();`;
  }

  // Helper methods
  async fillCodeAreas(template) {
    const codeAreas = await this.page.locator('textarea, .code-editor, .tryit-editor, #textareaCode').all();
    
    for (const codeArea of codeAreas) {
      try {
        const isVisible = await codeArea.isVisible();
        if (isVisible) {
          const currentValue = await codeArea.inputValue();
          if (!currentValue.trim()) {
            await codeArea.fill(template);
            console.log('✏️ Code area filled with template');
          }
        }
      } catch (error) {
        console.log('⚠️ Could not fill code area:', error.message);
      }
    }
  }

  async runCode() {
    const runButtons = await this.page.locator('button:has-text("Run"), button:has-text("运行"), button:has-text("执行"), #runbtn, .run-btn').all();
    
    for (const button of runButtons) {
      try {
        const isVisible = await button.isVisible();
        if (isVisible) {
          await button.click();
          console.log('▶️ Code execution triggered');
          break;
        }
      } catch (error) {
        console.log('⚠️ Could not click run button:', error.message);
      }
    }
  }

  async answerQuizQuestions() {
    const quizAnswers = {
      'html': ['html', 'HTML', '<html>', 'hypertext markup language'],
      'css': ['css', 'CSS', 'cascading style sheets', 'style'],
      'javascript': ['javascript', 'JavaScript', 'js', 'JS'],
      'python': ['python', 'Python', 'py'],
      'java': ['java', 'Java'],
      'php': ['php', 'PHP']
    };

    // Fill text inputs
    const textInputs = await this.page.locator('input[type="text"]').all();
    for (const input of textInputs) {
      try {
        const isVisible = await input.isVisible();
        if (isVisible) {
          const placeholder = await input.getAttribute('placeholder') || '';
          const name = await input.getAttribute('name') || '';
          const context = (placeholder + ' ' + name).toLowerCase();
          
          for (const [topic, answers] of Object.entries(quizAnswers)) {
            if (context.includes(topic)) {
              await input.fill(answers[0]);
              console.log(`📝 Filled quiz answer: ${answers[0]}`);
              break;
            }
          }
        }
      } catch (error) {
        console.log('⚠️ Could not fill quiz input:', error.message);
      }
    }

    // Select radio buttons
    const radioGroups = await this.page.locator('input[type="radio"]').all();
    const checkedGroups = new Set();
    
    for (const radio of radioGroups) {
      try {
        const name = await radio.getAttribute('name');
        if (name && !checkedGroups.has(name)) {
          await radio.check();
          checkedGroups.add(name);
          console.log(`☑️ Selected radio option for: ${name}`);
        }
      } catch (error) {
        console.log('⚠️ Could not select radio button:', error.message);
      }
    }
  }

  async submitQuiz() {
    const submitButtons = await this.page.locator('button:has-text("Submit"), button:has-text("提交"), button:has-text("完成"), input[type="submit"]').all();
    
    for (const button of submitButtons) {
      try {
        const isVisible = await button.isVisible();
        if (isVisible) {
          await button.click();
          console.log('📤 Quiz submitted');
          break;
        }
      } catch (error) {
        console.log('⚠️ Could not submit quiz:', error.message);
      }
    }
  }
}

// CLI usage
async function main() {
  const args = process.argv.slice(2);
  const utility = new RunoobAutoFinishUtility();
  
  try {
    await utility.initialize(false); // Set to true for headless mode
    
    if (args.length === 0) {
      // Default demo URLs
      const demoUrls = [
        'https://www.runoob.com/html/html-tutorial.html',
        'https://www.runoob.com/css/css-tutorial.html',
        'https://www.runoob.com/js/js-tutorial.html'
      ];
      
      console.log('🎯 Running demo with default URLs...');
      await utility.batchProcess(demoUrls);
    } else {
      // Process provided URLs
      console.log(`🎯 Processing ${args.length} provided URLs...`);
      await utility.batchProcess(args);
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await utility.close();
  }
}

// Export for module usage
module.exports = { RunoobAutoFinishUtility };

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}
