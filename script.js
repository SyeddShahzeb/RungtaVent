// CampusVent - Main JavaScript File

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
            statusClass = 'status-under-review 