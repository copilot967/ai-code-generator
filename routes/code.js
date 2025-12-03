const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const CodeGeneration = require('../models/CodeGeneration');
const User = require('../models/User');
const GuestSession = require('../models/GuestSession');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const GUEST_REQUEST_LIMIT = parseInt(process.env.GUEST_REQUEST_LIMIT) || 10;

// Auth middleware
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// Code generation templates and logic
const codeTemplates = {
  html: {
    basic: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
        }
    </style>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is a basic HTML template.</p>
</body>
</html>`,
    form: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .form-container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            width: 100%;
            max-width: 500px;
        }
        h2 { color: #333; margin-bottom: 30px; }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            color: #555;
            font-weight: 500;
        }
        input, textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 5px;
            font-size: 14px;
            transition: border-color 0.3s;
        }
        input:focus, textarea:focus {
            outline: none;
            border-color: #667eea;
        }
        button {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            transition: transform 0.2s;
        }
        button:hover {
            transform: translateY(-2px);
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h2>Contact Us</h2>
        <form id="contactForm">
            <div class="form-group">
                <label for="name">Name</label>
                <input type="text" id="name" required>
            </div>
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" required>
            </div>
            <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" rows="5" required></textarea>
            </div>
            <button type="submit">Send Message</button>
        </form>
    </div>
    <script>
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted! (Demo only)');
        });
    </script>
</body>
</html>`
  },
  javascript: {
    function: `// Simple JavaScript function example
function greet(name) {
    return \`Hello, \${name}! Welcome to our platform.\`;
}

// Usage
console.log(greet('World'));

// Arrow function version
const greetArrow = (name) => \`Hello, \${name}!\`;

// Async function example
async function fetchData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}`,
    class: `// JavaScript Class Example
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.createdAt = new Date();
    }

    getInfo() {
        return \`Name: \${this.name}, Email: \${this.email}\`;
    }

    updateEmail(newEmail) {
        if (this.validateEmail(newEmail)) {
            this.email = newEmail;
            return true;
        }
        return false;
    }

    validateEmail(email) {
        const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        return regex.test(email);
    }
}

// Usage
const user = new User('John Doe', 'john@example.com');
console.log(user.getInfo());`
  },
  python: {
    function: `# Python function examples
def greet(name):
    """
    Greet a user by name
    Args:
        name (str): The name of the person to greet
    Returns:
        str: A greeting message
    """
    return f"Hello, {name}! Welcome to our platform."

# Usage
print(greet("World"))

# List comprehension example
def get_even_numbers(numbers):
    """Get all even numbers from a list"""
    return [num for num in numbers if num % 2 == 0]

# Example usage
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_nums = get_even_numbers(numbers)
print(f"Even numbers: {even_nums}")

# Decorator example
def timer_decorator(func):
    """Decorator to measure function execution time"""
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer_decorator
def slow_function():
    import time
    time.sleep(1)
    return "Done!"

# Usage
slow_function()`,
    class: `# Python Class Example
class User:
    """A class representing a user in the system"""
    
    def __init__(self, name, email):
        self.name = name
        self.email = email
        self.is_active = True
        
    def get_info(self):
        """Return user information as a string"""
        return f"Name: {self.name}, Email: {self.email}"
    
    def deactivate(self):
        """Deactivate the user account"""
        self.is_active = False
        
    def __repr__(self):
        return f"User(name='{self.name}', email='{self.email}')"
    
    def __str__(self):
        return self.get_info()

# Usage
user = User("John Doe", "john@example.com")
print(user)
print(user.get_info())`
  }
};

// AI-powered code generation (simplified version)
function generateCode(prompt, language) {
  const lowerPrompt = prompt.toLowerCase();
  
  // Template matching logic
  if (language === 'html') {
    if (lowerPrompt.includes('form') || lowerPrompt.includes('contact')) {
      return {
        code: codeTemplates.html.form,
        explanation: 'Generated a responsive contact form with modern styling, input validation, and form submission handling.'
      };
    }
    return {
      code: codeTemplates.html.basic,
      explanation: 'Generated a basic HTML template with proper structure and meta tags.'
    };
  }
  
  if (language === 'javascript') {
    if (lowerPrompt.includes('class')) {
      return {
        code: codeTemplates.javascript.class,
        explanation: 'Generated a JavaScript class with constructor, methods, and validation. Demonstrates OOP principles in JavaScript.'
      };
    }
    return {
      code: codeTemplates.javascript.function,
      explanation: 'Generated JavaScript functions including regular functions, arrow functions, and async/await patterns for handling promises.'
    };
  }
  
  if (language === 'python') {
    if (lowerPrompt.includes('class')) {
      return {
        code: codeTemplates.python.class,
        explanation: 'Generated a Python class with special methods (__init__, __repr__, __str__) and instance methods following Python best practices.'
      };
    }
    return {
      code: codeTemplates.python.function,
      explanation: 'Generated Python functions with proper documentation, type hints suggestion, list comprehensions, and decorator pattern example.'
    };
  }
  
  // Generic code for other languages
  const genericCode = {
    css: `/* Modern CSS Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.btn {
    display: inline-block;
    padding: 10px 20px;
    background: #007bff;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    transition: background 0.3s ease;
}

.btn:hover {
    background: #0056b3;
}`,
    java: `// Java Class Example
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Create instance of custom class
        Person person = new Person("John Doe", 25);
        person.introduce();
    }
}

class Person {
    private String name;
    private int age;
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public void introduce() {
        System.out.println("Hi, I'm " + name + " and I'm " + age + " years old.");
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
}`,
    cpp: `#include <iostream>
#include <string>
using namespace std;

// C++ Class Example
class Person {
private:
    string name;
    int age;

public:
    // Constructor
    Person(string n, int a) : name(n), age(a) {}
    
    // Method
    void introduce() {
        cout << "Hi, I'm " << name << " and I'm " << age << " years old." << endl;
    }
    
    // Getter
    string getName() {
        return name;
    }
    
    // Setter
    void setName(string n) {
        name = n;
    }
};

int main() {
    Person person("John Doe", 25);
    person.introduce();
    return 0;
}`,
    sql: `-- SQL Database Schema Example
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sample Queries
-- Insert a new user
INSERT INTO users (username, email, password_hash) 
VALUES ('johndoe', 'john@example.com', 'hashed_password_here');

-- Get all posts with user information
SELECT p.*, u.username 
FROM posts p 
JOIN users u ON p.user_id = u.id 
ORDER BY p.created_at DESC;

-- Update user email
UPDATE users 
SET email = 'newemail@example.com' 
WHERE username = 'johndoe';`
  };
  
  const code = genericCode[language] || `// ${language.toUpperCase()} code\n// Generated based on: ${prompt}\n\nconsole.log("Code generation for ${language}");`;
  const explanation = `Generated ${language} code based on your prompt: "${prompt}". This includes basic structure and common patterns for ${language}.`;
  
  return { code, explanation };
}

// @route   POST /api/code/generate
// @desc    Generate code based on prompt
// @access  Private
router.post('/generate', authenticate, [
  body('prompt').trim().notEmpty().withMessage('Prompt is required'),
  body('language').isIn(['html', 'css', 'javascript', 'python', 'java', 'cpp', 'csharp', 'php', 'ruby', 'go', 'rust', 'typescript', 'sql', 'other']).withMessage('Invalid language')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { prompt, language } = req.body;

    // Check request limits for guest users
    if (req.user.isGuest) {
      const session = await GuestSession.findOne({ sessionId: req.user.sessionId });
      if (!session) {
        return res.status(401).json({ error: 'Session expired' });
      }
      
      if (session.requestCount >= GUEST_REQUEST_LIMIT) {
        return res.status(403).json({ 
          error: `Guest limit reached. Please sign up for unlimited access.`,
          limitReached: true
        });
      }
      
      session.requestCount += 1;
      await session.save();
    } else {
      const user = await User.findById(req.user.userId);
      if (user) {
        user.requestCount += 1;
        await user.save();
      }
    }

    // Generate code
    const { code, explanation } = generateCode(prompt, language);

    // Save generation history for registered users
    if (!req.user.isGuest) {
      const codeGeneration = new CodeGeneration({
        userId: req.user.userId,
        prompt,
        language,
        generatedCode: code,
        explanation,
        source: 'ai'
      });
      await codeGeneration.save();
    }

    res.json({
      success: true,
      data: {
        code,
        explanation,
        language,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Code generation error:', error);
    res.status(500).json({ error: 'Error generating code' });
  }
});

// @route   GET /api/code/history
// @desc    Get user's code generation history
// @access  Private
router.get('/history', authenticate, async (req, res) => {
  try {
    if (req.user.isGuest) {
      return res.status(403).json({ error: 'History not available for guest users' });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const history = await CodeGeneration.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await CodeGeneration.countDocuments({ userId: req.user.userId });

    res.json({
      success: true,
      data: history,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Error fetching history' });
  }
});

// @route   DELETE /api/code/history/:id
// @desc    Delete a specific code generation from history
// @access  Private
router.delete('/history/:id', authenticate, async (req, res) => {
  try {
    if (req.user.isGuest) {
      return res.status(403).json({ error: 'Operation not available for guest users' });
    }

    const generation = await CodeGeneration.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!generation) {
      return res.status(404).json({ error: 'Code generation not found' });
    }

    res.json({
      success: true,
      message: 'Code generation deleted successfully'
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Error deleting code generation' });
  }
});

module.exports = router;
