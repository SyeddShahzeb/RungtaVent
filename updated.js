// CampusVent - Main JavaScript File with Navigation

// Sample data for feedback posts
const feedbackData = [
    {
        id: 1,
        title: "Library AC is too cold!",
        content: "The library AC on the 2nd floor is freezing. Can we adjust the temperature? It's difficult to concentrate when it's this cold.",
        category: "Facilities",
        sentiment: "critical",
        votes: { up: 42, down: 3 },
        time: "2 hours ago",
        status: "resolved",
        comments: 8
    },
    {
        id: 2,
        title: "More vegan options in cafeteria",
        content: "As a vegan student, I find the options very limited. Could we have at least 2 vegan options per meal?",
        category: "Food",
        sentiment: "suggestion",
        votes: { up: 89, down: 2 },
        time: "5 hours ago",
        status: "under-review",
        comments: 15
    },
    {
        id: 3,
        title: "WiFi in dormitories needs improvement",
        content: "The WiFi connection in the north dormitory is very unstable, especially in the evenings.",
        category: "Technology",
        sentiment: "urgent",
        votes: { up: 124, down: 7 },
        time: "1 day ago",
        status: "under-review",
        comments: 22
    },
    {
        id: 4,
        title: "Extend library hours during exams",
        content: "During exam season, it would be helpful if the library could stay open until midnight.",
        category: "Academic",
        sentiment: "suggestion",
        votes: { up: 203, down: 12 },
        time: "2 days ago",
        status: "resolved",
        comments: 31
    },
    {
        id: 5,
        title: "More water fountains on campus",
        content: "There are areas on campus where water fountains are too far apart, especially near the sports complex.",
        category: "Facilities",
        sentiment: "suggestion",
        votes: { up: 56, down: 3 },
        time: "3 days ago",
        status: "under-review",
        comments: 9
    },
    {
        id: 6,
        title: "Broken chairs in lecture hall B",
        content: "Several chairs in lecture hall B are broken and need immediate replacement for safety.",
        category: "Facilities",
        sentiment: "critical",
        votes: { up: 78, down: 1 },
        time: "4 days ago",
        status: "resolved",
        comments: 12
    }
];

// Sample test data for alumni page
const testData = [
    {
        id: 1,
        name: "Data Structures & Algorithms",
        description: "Comprehensive test covering arrays, linked lists, trees, graphs, and algorithms",
        duration: "90 min",
        questions: 50,
        difficulty: "medium",
        category: "Computer Science",
        contributor: "Rajesh Kumar (Google)",
        topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting", "Searching"],
        rating: 4.8
    },
    {
        id: 2,
        name: "Operating Systems",
        description: "Test on processes, threads, memory management, file systems",
        duration: "60 min",
        questions: 40,
        difficulty: "hard",
        category: "Computer Science",
        contributor: "Anjali Mehta (MIT)",
        topics: ["Process Management", "Memory", "File Systems", "Scheduling"],
        rating: 4.6
    },
    {
        id: 3,
        name: "Database Management",
        description: "SQL queries, normalization, transactions, indexing",
        duration: "75 min",
        questions: 45,
        difficulty: "medium",
        category: "Computer Science",
        contributor: "Sanjay Verma (Amazon)",
        topics: ["SQL", "Normalization", "Transactions", "Indexing"],
        rating: 4.7
    },
    {
        id: 4,
        name: "Placement Aptitude Test",
        description: "Quantitative, logical, and verbal reasoning for campus placements",
        duration: "120 min",
        questions: 60,
        difficulty: "easy",
        category: "Placement Preparation",
        contributor: "Campus Placement Cell",
        topics: ["Quantitative", "Logical", "Verbal", "Reasoning"],
        rating: 4.5
    },
    {
        id: 5,
        name: "Machine Learning Basics",
        description: "Fundamentals of ML algorithms and their applications",
        duration: "80 min",
        questions: 35,
        difficulty: "hard",
        category: "Computer Science",
        contributor: "Priya Sharma (Microsoft)",
        topics: ["Supervised Learning", "Unsupervised", "Neural Networks"],
        rating: 4.9
    },
    {
        id: 6,
        name: "Web Development Interview",
        description: "Frontend and backend development concepts and questions",
        duration: "100 min",
        questions: 55,
        difficulty: "medium",
        category: "Computer Science",
        contributor: "Amit Patel (Facebook)",
        topics: ["HTML/CSS", "JavaScript", "React", "Node.js"],
        rating: 4.4
    }
];

// DOM elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initPage();
    
    // Load recent feedback on homepage
    if (document.getElementById('recentFeedback')) {
        loadRecentFeedback();
    }
    
    // Setup voting buttons
    setupVoting();
    
    // Update stats with animation
    animateStats();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup modal functionality
    setupModals();
    
    // Setup FAB button
    setupFAB();
    
    // Check if we're on a specific page and load appropriate content
    checkPageSpecificFunctions();
});

// Initialize the page
function initPage() {
    console.log("CampusVent Portal loaded for Rungta University");
    
    // Set current year in footer if needed
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
    
    // Set active navigation link based on current page
    setActiveNavLink();
}

// Set active navigation link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Load recent feedback on homepage
function loadRecentFeedback() {
    const feedbackGrid = document.getElementById('recentFeedback');
    
    if (!feedbackGrid) return;
    
    // Clear loading placeholders if any
    feedbackGrid.innerHTML = '';
    
    // Show only 3 most recent feedback items
    const recentFeedback = feedbackData.slice(0, 3);
    
    recentFeedback.forEach(feedback => {
        const feedbackCard = createFeedbackCard(feedback);
        feedbackGrid.appendChild(feedbackCard);
    });
}

// Create a feedback card element
function createFeedbackCard(feedback) {
    const card = document.createElement('div');
    card.className = `feedback-card ${feedback.sentiment}`;
    card.dataset.id = feedback.id;
    
    // Determine badge color based on sentiment
    let badgeClass = '';
    let badgeText = '';
    
    switch(feedback.sentiment) {
        case 'critical':
            badgeClass = 'badge-critical';
            badgeText = 'Critical';
            break;
        case 'urgent':
            badgeClass = 'badge-urgent';
            badgeText = 'Urgent';
            break;
        case 'suggestion':
            badgeClass = 'badge-suggestion';
            badgeText = 'Suggestion';
            break;
    }
    
    // Determine status badge
    let statusClass = '';
    let statusText = '';
    
    switch(feedback.status) {
        case 'resolved':
            statusClass = 'status-resolved';
            statusText = 'Resolved';
            break;
        case 'under-review':
            statusClass = 'status-under-review';
            statusText = 'Under Review';
            break;
    }
    
    card.innerHTML = `
        <div class="feedback-header">
            <div class="feedback-badge ${badgeClass}">${badgeText}</div>
            <div class="feedback-time">${feedback.time}</div>
        </div>
        <div class="feedback-body">
            <h3>${feedback.title}</h3>
            <p>${feedback.content}</p>
        </div>
        <div class="feedback-footer">
            <div class="feedback-votes">
                <button class="vote-btn upvote" data-id="${feedback.id}">
                    <i class="fas fa-thumbs-up"></i>
                    <span class="vote-count">${feedback.votes.up}</span>
                </button>
                <button class="vote-btn downvote" data-id="${feedback.id}">
                    <i class="fas fa-thumbs-down"></i>
                    <span class="vote-count">${feedback.votes.down}</span>
                </button>
            </div>
            <div class="feedback-status ${statusClass}">${statusText}</div>
        </div>
    `;
    
    return card;
}

// Setup voting functionality
function setupVoting() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.vote-btn')) {
            const voteBtn = e.target.closest('.vote-btn');
            const feedbackId = voteBtn.dataset.id;
            const isUpvote = voteBtn.classList.contains('upvote');
            
            // Toggle active state
            const allVoteBtns = document.querySelectorAll(`[data-id="${feedbackId}"]`);
            allVoteBtns.forEach(btn => btn.classList.remove('active'));
            
            voteBtn.classList.add('active');
            
            // Update vote count with animation
            const voteCount = voteBtn.querySelector('.vote-count');
            const currentCount = parseInt(voteCount.textContent);
            voteCount.textContent = currentCount + 1;
            
            // Add visual feedback
            voteBtn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                voteBtn.style.transform = 'scale(1)';
            }, 300);
            
            // In a real app, you would send this to a server
            console.log(`User ${isUpvote ? 'upvoted' : 'downvoted'} feedback ${feedbackId}`);
        }
    });
}

// Animate statistics counters
function animateStats() {
    const statElements = document.querySelectorAll('.stat-number');
    
    statElements.forEach(stat => {
        if (stat.textContent.includes('%')) {
            animatePercentage(stat);
        } else {
            animateCounter(stat);
        }
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/,/g, ''));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

function animatePercentage(element) {
    const target = parseInt(element.textContent);
    const duration = 1500;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '%';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '%';
        }
    }, 16);
}

// Setup mobile menu
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navLinks.style.display = 'flex';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }
}

// Setup modal functionality
function setupModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close, .btn-secondary[id$="Cancel"], .btn-secondary[id$="Edit"]');
    
    // Close modal when clicking close button or cancel
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        });
    });
    
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    closeModal(modal);
                }
            });
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Setup Floating Action Button
function setupFAB() {
    const fabButton = document.getElementById('fabButton');
    if (!fabButton) return;
    
    fabButton.addEventListener('click', function() {
        // Different actions based on current page
        const currentPage = window.location.pathname.split('/').pop();
        
        switch(currentPage) {
            case 'index.html':
                window.location.href = 'feedback.html';
                break;
            case 'dashboard.html':
                window.location.href = 'feedback.html';
                break;
            case 'feedback.html':
                document.getElementById('feedbackTitle')?.focus();
                break;
            case 'discussion.html':
                document.getElementById('createRoomBtn')?.click();
                break;
            case 'alumni.html':
                // Scroll to test categories
                document.querySelector('.categories-section')?.scrollIntoView({
                    behavior: 'smooth'
                });
                break;
            default:
                window.location.href = 'feedback.html';
        }
    });
}

// Check page-specific functions
function checkPageSpecificFunctions() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'feedback.html':
            setupFeedbackPage();
            break;
        case 'discussion.html':
            setupDiscussionPage();
            break;
        case 'alumni.html':
            setupAlumniPage();
            break;
        case 'dashboard.html':
            setupDashboardPage();
            break;
    }
}

// Setup Feedback Page
function setupFeedbackPage() {
    const feedbackForm = document.getElementById('feedbackForm');
    const previewBtn = document.getElementById('previewBtn');
    const previewModal = document.getElementById('previewModal');
    const submitPreviewBtn = document.getElementById('submitPreview');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitFeedback();
        });
    }
    
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            showFeedbackPreview();
        });
    }
    
    if (submitPreviewBtn) {
        submitPreviewBtn.addEventListener('click', function