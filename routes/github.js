const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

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

// GitHub API helper
const githubAPI = axios.create({
  baseURL: 'https://api.github.com',
  headers: GITHUB_TOKEN ? {
    'Authorization': `token ${GITHUB_TOKEN}`,
    'Accept': 'application/vnd.github.v3+json'
  } : {
    'Accept': 'application/vnd.github.v3+json'
  }
});

// @route   POST /api/github/fetch
// @desc    Fetch code from GitHub repository
// @access  Private
router.post('/fetch', authenticate, async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'GitHub URL is required' });
    }

    // Parse GitHub URL
    const regex = /github\.com\/([^\/]+)\/([^\/]+)(?:\/blob\/[^\/]+\/(.+))?/;
    const match = url.match(regex);

    if (!match) {
      return res.status(400).json({ error: 'Invalid GitHub URL format' });
    }

    const [, owner, repo, filePath] = match;

    if (filePath) {
      // Fetch specific file
      const response = await githubAPI.get(`/repos/${owner}/${repo}/contents/${filePath}`);
      
      if (response.data.type === 'file') {
        const content = Buffer.from(response.data.content, 'base64').toString('utf-8');
        
        return res.json({
          success: true,
          data: {
            type: 'file',
            name: response.data.name,
            path: response.data.path,
            content,
            size: response.data.size,
            url: response.data.html_url
          }
        });
      }
    }

    // Fetch repository info
    const repoResponse = await githubAPI.get(`/repos/${owner}/${repo}`);
    
    res.json({
      success: true,
      data: {
        type: 'repository',
        name: repoResponse.data.name,
        fullName: repoResponse.data.full_name,
        description: repoResponse.data.description,
        language: repoResponse.data.language,
        stars: repoResponse.data.stargazers_count,
        forks: repoResponse.data.forks_count,
        url: repoResponse.data.html_url,
        defaultBranch: repoResponse.data.default_branch
      }
    });
  } catch (error) {
    console.error('GitHub fetch error:', error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Repository or file not found' });
    }
    
    if (error.response?.status === 403) {
      return res.status(403).json({ error: 'GitHub API rate limit exceeded. Try again later.' });
    }
    
    res.status(500).json({ error: 'Error fetching from GitHub' });
  }
});

// @route   GET /api/github/browse/:owner/:repo
// @desc    Browse repository contents
// @access  Private
router.get('/browse/:owner/:repo', authenticate, async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const path = req.query.path || '';

    const response = await githubAPI.get(`/repos/${owner}/${repo}/contents/${path}`);
    
    const contents = Array.isArray(response.data) ? response.data : [response.data];
    
    const items = contents.map(item => ({
      name: item.name,
      path: item.path,
      type: item.type,
      size: item.size,
      url: item.html_url,
      downloadUrl: item.download_url
    }));

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    console.error('GitHub browse error:', error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Repository or path not found' });
    }
    
    if (error.response?.status === 403) {
      return res.status(403).json({ error: 'GitHub API rate limit exceeded' });
    }
    
    res.status(500).json({ error: 'Error browsing repository' });
  }
});

// @route   GET /api/github/file/:owner/:repo/*
// @desc    Get specific file content
// @access  Private
router.get('/file/:owner/:repo/*', authenticate, async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const filePath = req.params[0];

    const response = await githubAPI.get(`/repos/${owner}/${repo}/contents/${filePath}`);
    
    if (response.data.type !== 'file') {
      return res.status(400).json({ error: 'Not a file' });
    }

    const content = Buffer.from(response.data.content, 'base64').toString('utf-8');
    
    res.json({
      success: true,
      data: {
        name: response.data.name,
        path: response.data.path,
        content,
        size: response.data.size,
        url: response.data.html_url,
        language: getLanguageFromExtension(response.data.name)
      }
    });
  } catch (error) {
    console.error('GitHub file fetch error:', error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    res.status(500).json({ error: 'Error fetching file' });
  }
});

// @route   GET /api/github/search
// @desc    Search repositories
// @access  Private
router.get('/search', authenticate, async (req, res) => {
  try {
    const { q, language, sort = 'stars', page = 1 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    let query = q;
    if (language) {
      query += ` language:${language}`;
    }

    const response = await githubAPI.get('/search/repositories', {
      params: {
        q: query,
        sort,
        order: 'desc',
        per_page: 10,
        page
      }
    });

    const repositories = response.data.items.map(repo => ({
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      owner: {
        login: repo.owner.login,
        avatar: repo.owner.avatar_url
      }
    }));

    res.json({
      success: true,
      data: repositories,
      total: response.data.total_count
    });
  } catch (error) {
    console.error('GitHub search error:', error.response?.data || error.message);
    
    if (error.response?.status === 403) {
      return res.status(403).json({ error: 'GitHub API rate limit exceeded' });
    }
    
    res.status(500).json({ error: 'Error searching repositories' });
  }
});

// Helper function to get language from file extension
function getLanguageFromExtension(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  const languageMap = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'py': 'python',
    'java': 'java',
    'cpp': 'cpp',
    'c': 'cpp',
    'cs': 'csharp',
    'php': 'php',
    'rb': 'ruby',
    'go': 'go',
    'rs': 'rust',
    'html': 'html',
    'css': 'css',
    'sql': 'sql',
    'json': 'json',
    'xml': 'xml',
    'md': 'markdown'
  };
  
  return languageMap[ext] || 'other';
}

module.exports = router;
