// API Base URL
const API_URL = window.location.origin + '/api';

// State Management
const state = {
    token: localStorage.getItem('token') || null,
    user: null,
    currentCode: '',
    currentLanguage: 'javascript'
};

// DOM Elements
const elements = {
    loadingScreen: document.getElementById('loadingScreen'),
    loginBtn: document.getElementById('loginBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    guestBtn: document.getElementById('guestBtn'),
    getStartedBtn: document.getElementById('getStartedBtn'),
    userInfo: document.getElementById('userInfo'),
    username: document.getElementById('username'),
    authModal: document.getElementById('authModal'),
    closeAuthModal: document.getElementById('closeAuthModal'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    showSignup: document.getElementById('showSignup'),
    showLogin: document.getElementById('showLogin'),
    loginSubmitBtn: document.getElementById('loginSubmitBtn'),
    signupSubmitBtn: document.getElementById('signupSubmitBtn'),
    codePrompt: document.getElementById('codePrompt'),
    language: document.getElementById('language'),
    generateBtn: document.getElementById('generateBtn'),
    codeOutput: document.getElementById('codeOutput'),
    explanation: document.getElementById('explanation'),
    copyBtn: document.getElementById('copyBtn'),
    previewBtn: document.getElementById('previewBtn'),
    requestLimit: document.getElementById('requestLimit'),
    requestLimitText: document.getElementById('requestLimitText'),
    githubUrl: document.getElementById('githubUrl'),
    fetchGithubBtn: document.getElementById('fetchGithubBtn'),
    githubResult: document.getElementById('githubResult'),
    historyContainer: document.getElementById('historyContainer'),
    previewModal: document.getElementById('previewModal'),
    closePreview: document.getElementById('closePreview'),
    previewFrame: document.getElementById('previewFrame')
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        elements.loadingScreen.classList.add('hidden');
    }, 1000);

    initializeAuth();
    setupEventListeners();
    setupNavigation();
});

// Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Event Listeners
function setupEventListeners() {
    elements.loginBtn.addEventListener('click', () => openAuthModal('login'));
    elements.logoutBtn.addEventListener('click', logout);
    elements.guestBtn.addEventListener('click', createGuestSession);
    elements.getStartedBtn.addEventListener('click', () => {
        if (state.token) {
            document.querySelector('#generate').scrollIntoView({ behavior: 'smooth' });
        } else {
            openAuthModal('login');
        }
    });
    
    elements.closeAuthModal.addEventListener('click', closeAuthModal);
    elements.showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        switchAuthForm('signup');
    });
    elements.showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        switchAuthForm('login');
    });
    
    elements.loginSubmitBtn.addEventListener('click', handleLogin);
    elements.signupSubmitBtn.addEventListener('click', handleSignup);
    
    elements.generateBtn.addEventListener('click', generateCode);
    elements.copyBtn.addEventListener('click', copyCode);
    elements.previewBtn.addEventListener('click', showPreview);
    elements.closePreview.addEventListener('click', closePreview);
    
    elements.fetchGithubBtn.addEventListener('click', fetchFromGithub);
    
    elements.language.addEventListener('change', (e) => {
        state.currentLanguage = e.target.value;
        updatePreviewButton();
    });

    // Enter key handlers
    elements.loginPassword.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
    elements.signupPassword.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSignup();
    });
}

// Authentication
async function initializeAuth() {
    if (state.token) {
        try {
            const response = await fetch(`${API_URL}/auth/verify`, {
                headers: {
                    'Authorization': `Bearer ${state.token}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                state.user = data.user;
                updateUI();
                loadHistory();
            } else {
                logout();
            }
        } catch (error) {
            console.error('Auth verification error:', error);
            logout();
        }
    }
}

function openAuthModal(type) {
    elements.authModal.classList.add('show');
    switchAuthForm(type);
}

function closeAuthModal() {
    elements.authModal.classList.remove('show');
}

function switchAuthForm(type) {
    if (type === 'login') {
        elements.loginForm.style.display = 'block';
        elements.signupForm.style.display = 'none';
        document.getElementById('authModalTitle').textContent = 'Login';
    } else {
        elements.loginForm.style.display = 'none';
        elements.signupForm.style.display = 'block';
        document.getElementById('authModalTitle').textContent = 'Sign Up';
    }
}

async function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.token = data.token;
            state.user = data.user;
            localStorage.setItem('token', data.token);
            closeAuthModal();
            updateUI();
            loadHistory();
            showToast('Login successful!', 'success');
        } else {
            showToast(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Login failed. Please try again.', 'error');
    }
}

async function handleSignup() {
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    if (!username || !email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.token = data.token;
            state.user = data.user;
            localStorage.setItem('token', data.token);
            closeAuthModal();
            updateUI();
            showToast('Account created successfully!', 'success');
        } else {
            showToast(data.error || 'Signup failed', 'error');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showToast('Signup failed. Please try again.', 'error');
    }
}

async function createGuestSession() {
    try {
        const response = await fetch(`${API_URL}/auth/guest`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.token = data.token;
            state.user = data.user;
            localStorage.setItem('token', data.token);
            updateUI();
            showToast('Guest session created! You have 10 free requests.', 'success');
            document.querySelector('#generate').scrollIntoView({ behavior: 'smooth' });
        } else {
            showToast(data.error || 'Failed to create guest session', 'error');
        }
    } catch (error) {
        console.error('Guest session error:', error);
        showToast('Failed to create guest session', 'error');
    }
}

function logout() {
    state.token = null;
    state.user = null;
    localStorage.removeItem('token');
    updateUI();
    elements.historyContainer.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-history"></i>
            <p>No history available. Generate some code to get started!</p>
        </div>
    `;
    showToast('Logged out successfully', 'success');
}

function updateUI() {
    if (state.user) {
        elements.loginBtn.style.display = 'none';
        elements.logoutBtn.style.display = 'block';
        elements.userInfo.style.display = 'flex';
        
        if (state.user.isGuest) {
            elements.username.textContent = 'Guest User';
            elements.requestLimit.style.display = 'block';
            elements.requestLimitText.textContent = `${state.user.requestsRemaining || 10} requests remaining`;
        } else {
            elements.username.textContent = state.user.username;
            elements.requestLimit.style.display = 'none';
        }
    } else {
        elements.loginBtn.style.display = 'block';
        elements.logoutBtn.style.display = 'none';
        elements.userInfo.style.display = 'none';
        elements.requestLimit.style.display = 'none';
    }
}

// Code Generation
async function generateCode() {
    const prompt = elements.codePrompt.value.trim();
    const language = elements.language.value;
    
    if (!prompt) {
        showToast('Please enter a code description', 'error');
        return;
    }
    
    if (!state.token) {
        showToast('Please login or use guest mode', 'error');
        openAuthModal('login');
        return;
    }
    
    elements.generateBtn.disabled = true;
    elements.generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    
    try {
        const response = await fetch(`${API_URL}/code/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({ prompt, language })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.currentCode = data.data.code;
            state.currentLanguage = language;
            displayCode(data.data.code, language, data.data.explanation);
            showToast('Code generated successfully!', 'success');
            
            if (state.user && !state.user.isGuest) {
                loadHistory();
            } else if (state.user && state.user.isGuest) {
                const remaining = (state.user.requestsRemaining || 10) - 1;
                state.user.requestsRemaining = remaining;
                elements.requestLimitText.textContent = `${remaining} requests remaining`;
                
                if (remaining === 0) {
                    showToast('You have reached your guest limit. Please sign up for unlimited access!', 'warning');
                }
            }
        } else {
            if (data.limitReached) {
                showToast('Guest limit reached! Please sign up for unlimited access.', 'error');
                setTimeout(() => openAuthModal('signup'), 1500);
            } else {
                showToast(data.error || 'Code generation failed', 'error');
            }
        }
    } catch (error) {
        console.error('Code generation error:', error);
        showToast('Code generation failed. Please try again.', 'error');
    } finally {
        elements.generateBtn.disabled = false;
        elements.generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Code';
    }
}

function displayCode(code, language, explanation) {
    elements.codeOutput.querySelector('code').textContent = code;
    elements.codeOutput.querySelector('code').className = `language-${language}`;
    
    if (typeof Prism !== 'undefined') {
        Prism.highlightElement(elements.codeOutput.querySelector('code'));
    }
    
    if (explanation) {
        elements.explanation.textContent = explanation;
        elements.explanation.style.display = 'block';
    }
    
    updatePreviewButton();
}

function updatePreviewButton() {
    const webLanguages = ['html', 'css', 'javascript'];
    if (webLanguages.includes(state.currentLanguage)) {
        elements.previewBtn.style.display = 'block';
    } else {
        elements.previewBtn.style.display = 'none';
    }
}

function copyCode() {
    navigator.clipboard.writeText(state.currentCode).then(() => {
        showToast('Code copied to clipboard!', 'success');
        elements.copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            elements.copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
        }, 2000);
    }).catch(err => {
        console.error('Copy failed:', err);
        showToast('Failed to copy code', 'error');
    });
}

function showPreview() {
    elements.previewModal.classList.add('show');
    const iframe = elements.previewFrame;
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    
    if (state.currentLanguage === 'html') {
        doc.open();
        doc.write(state.currentCode);
        doc.close();
    } else if (state.currentLanguage === 'css') {
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <style>${state.currentCode}</style>
            </head>
            <body>
                <div class="container">
                    <h1>CSS Preview</h1>
                    <p>This is a preview of your CSS code.</p>
                    <button class="btn">Button</button>
                </div>
            </body>
            </html>
        `);
        doc.close();
    } else if (state.currentLanguage === 'javascript') {
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    #output { background: #f0f0f0; padding: 10px; border-radius: 5px; margin-top: 10px; }
                </style>
            </head>
            <body>
                <h1>JavaScript Preview</h1>
                <div id="output"></div>
                <script>
                    // Capture console.log
                    const output = document.getElementById('output');
                    const originalLog = console.log;
                    console.log = function(...args) {
                        output.innerHTML += args.join(' ') + '<br>';
                        originalLog.apply(console, args);
                    };
                    
                    try {
                        ${state.currentCode}
                    } catch (error) {
                        output.innerHTML = '<span style="color: red;">Error: ' + error.message + '</span>';
                    }
                </script>
            </body>
            </html>
        `);
        doc.close();
    }
}

function closePreview() {
    elements.previewModal.classList.remove('show');
}

// GitHub Integration
async function fetchFromGithub() {
    const url = elements.githubUrl.value.trim();
    
    if (!url) {
        showToast('Please enter a GitHub URL', 'error');
        return;
    }
    
    if (!state.token) {
        showToast('Please login or use guest mode', 'error');
        openAuthModal('login');
        return;
    }
    
    elements.fetchGithubBtn.disabled = true;
    elements.fetchGithubBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Fetching...';
    
    try {
        const response = await fetch(`${API_URL}/github/fetch`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({ url })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displayGithubResult(data.data);
            showToast('Repository fetched successfully!', 'success');
        } else {
            showToast(data.error || 'Failed to fetch from GitHub', 'error');
        }
    } catch (error) {
        console.error('GitHub fetch error:', error);
        showToast('Failed to fetch from GitHub', 'error');
    } finally {
        elements.fetchGithubBtn.disabled = false;
        elements.fetchGithubBtn.innerHTML = '<i class="fas fa-download"></i> Fetch Repository';
    }
}

function displayGithubResult(data) {
    if (data.type === 'file') {
        elements.githubResult.innerHTML = `
            <div class="repo-info">
                <h3><i class="fas fa-file-code"></i> ${data.name}</h3>
                <p><strong>Path:</strong> ${data.path}</p>
                <p><strong>Size:</strong> ${formatBytes(data.size)}</p>
                <a href="${data.url}" target="_blank" class="btn btn-small btn-secondary">
                    <i class="fas fa-external-link-alt"></i> View on GitHub
                </a>
            </div>
            <div class="output-section">
                <div class="output-header">
                    <h3>File Content</h3>
                    <button onclick="copyGithubCode('${btoa(data.content)}')" class="btn btn-small btn-secondary">
                        <i class="fas fa-copy"></i> Copy
                    </button>
                </div>
                <pre class="code-output"><code class="language-${data.language || 'javascript'}">${escapeHtml(data.content)}</code></pre>
            </div>
        `;
        
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    } else {
        elements.githubResult.innerHTML = `
            <div class="repo-info">
                <div class="repo-header">
                    <i class="fab fa-github"></i>
                    <div>
                        <h3>${data.fullName}</h3>
                        <p>${data.description || 'No description available'}</p>
                    </div>
                </div>
                <div class="repo-stats">
                    <div class="repo-stat">
                        <i class="fas fa-star"></i>
                        <span>${data.stars}</span>
                    </div>
                    <div class="repo-stat">
                        <i class="fas fa-code-branch"></i>
                        <span>${data.forks}</span>
                    </div>
                    <div class="repo-stat">
                        <i class="fas fa-code"></i>
                        <span>${data.language || 'Multiple'}</span>
                    </div>
                </div>
                <a href="${data.url}" target="_blank" class="btn btn-primary" style="margin-top: 1rem;">
                    <i class="fas fa-external-link-alt"></i> View on GitHub
                </a>
            </div>
        `;
    }
}

window.copyGithubCode = function(encodedContent) {
    const content = atob(encodedContent);
    navigator.clipboard.writeText(content).then(() => {
        showToast('Code copied to clipboard!', 'success');
    });
};

// History
async function loadHistory() {
    if (!state.user || state.user.isGuest) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/code/history`, {
            headers: {
                'Authorization': `Bearer ${state.token}`
            }
        });
        
        const data = await response.json();
        
        if (response.ok && data.data.length > 0) {
            displayHistory(data.data);
        }
    } catch (error) {
        console.error('History load error:', error);
    }
}

function displayHistory(history) {
    elements.historyContainer.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-header">
                <div>
                    <strong>${item.prompt.substring(0, 100)}${item.prompt.length > 100 ? '...' : ''}</strong>
                </div>
                <button onclick="deleteHistory('${item._id}')" class="btn btn-small btn-secondary">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <div class="history-meta">
                <span><i class="fas fa-code"></i> ${item.language}</span>
                <span><i class="fas fa-clock"></i> ${new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
            <pre class="code-output"><code class="language-${item.language}">${escapeHtml(item.generatedCode.substring(0, 200))}...</code></pre>
        </div>
    `).join('');
    
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
}

window.deleteHistory = async function(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
        const response = await fetch(`${API_URL}/code/history/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${state.token}`
            }
        });
        
        if (response.ok) {
            showToast('History item deleted', 'success');
            loadHistory();
        }
    } catch (error) {
        console.error('Delete error:', error);
        showToast('Failed to delete item', 'error');
    }
};

// Utility Functions
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.getElementById('toastContainer').appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    if (e.target === elements.authModal) {
        closeAuthModal();
    }
    if (e.target === elements.previewModal) {
        closePreview();
    }
});
