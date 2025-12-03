const mongoose = require('mongoose');

const codeGenerationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  prompt: {
    type: String,
    required: true,
    maxlength: 2000
  },
  language: {
    type: String,
    required: true,
    enum: ['html', 'css', 'javascript', 'python', 'java', 'cpp', 'csharp', 'php', 'ruby', 'go', 'rust', 'typescript', 'sql', 'other']
  },
  generatedCode: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    default: ''
  },
  source: {
    type: String,
    enum: ['ai', 'github', 'template'],
    default: 'ai'
  },
  githubUrl: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
codeGenerationSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('CodeGeneration', codeGenerationSchema);
