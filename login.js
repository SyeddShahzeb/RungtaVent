// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize login page
    initLoginPage();
});

function initLoginPage() {
    console.log("CampusVent Login Page Loaded");
    
    // Setup password toggle
    setupPasswordToggle();
    
    // Setup demo login buttons
    setupDemoLogin();
    
    // Setup form submission
    setupLoginForm();
    
    // Setup user type selection
    setupUserTypeSelection();
}

function setupPasswordToggle() {
    const passwordToggle = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            const icon = this.querySelector('i');
            if (type === 'text') {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                this.title = 'Hide password';
            } else {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                this.title = 'Show password';
            }
        });
    }
}

function setupDemoLogin() {
    const demoButtons = document.querySelectorAll('.demo-btn');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.dataset.id;
            const type = this.dataset.type;
            
            // Fill form with demo data
            document.getElementById('universityId').value = id;
            document.getElementById('password').value = 'demo1234';
            
            // Set user type
            document.querySelector(`input[name="userType"][value="${type}"]`).checked = true;
            
            // Show success message
            showLoginMessage(`Demo ${type} account loaded. Click "Sign In" to continue.`, 'success');
            
            // Highlight the form
            document.getElementById('loginForm').classList.add('demo-active');
            setTimeout(() => {
                document.getElementById('loginForm').classList.remove('demo-active');
            }, 2000);
        });
    });
}

function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const universityId = document.getElementById('universityId').value.trim();
            const password = document.getElementById('password').value;
            const userType = document.querySelector('input[name="userType"]:checked').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Validate inputs
            if (!validateLoginInputs(universityId, password)) {
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.btn-login');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // For demo purposes, accept any login
                performLogin(universityId, userType, rememberMe);
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

function validateLoginInputs(universityId, password) {
    // Clear previous errors
    clearLoginErrors();
    
    let isValid = true;
    
    // Validate University ID
    if (!universityId) {
        showInputError('universityId', 'University ID is required');
        isValid = false;
    } else if (!/^RU\d{4}[A-Z]{2}\d{3}$/.test(universityId)) {
        showInputError('universityId', 'Invalid format. Use: RU2023CS001');
        isValid = false;
    }
    
    // Validate Password
    if (!password) {
        showInputError('password', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showInputError('password', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    return isValid;
}

function showInputError(inputId, message) {
    const input = document.getElementById(inputId);
    const formGroup = input.closest('.form-group');
    
    // Add error class
    input.classList.add('error');
    formGroup.classList.add('has-error');
    
    // Create or update error message
    let errorElement = formGroup.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.8rem';
    errorElement.style.marginTop = '0.3rem';
}

function clearLoginErrors() {
    // Remove error classes
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
    
    // Remove error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());
}

function showLoginMessage(message, type = 'info') {
    // Remove existing messages
    const existingMsg = document.querySelector('.login-message');
    if (existingMsg) existingMsg.remove();
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `login-message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    messageDiv.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        animation: slideInDown 0.3s ease;
    `;
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
        messageDiv.style.color = '#10b981';
        messageDiv.style.border = '1px solid rgba(16, 185, 129, 0.2)';
    } else if (type === 'error') {
        messageDiv.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
        messageDiv.style.color = '#ef4444';
        messageDiv.style.border = '1px solid rgba(239, 68, 68, 0.2)';
    } else {
        messageDiv.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
        messageDiv.style.color = '#3b82f6';
        messageDiv.style.border = '1px solid rgba(59, 130, 246, 0.2)';
    }
    
    // Insert after form
    const loginForm = document.getElementById('loginForm');
    loginForm.parentNode.insertBefore(messageDiv, loginForm.nextSibling);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }
    }, 5000);
}

function performLogin(universityId, userType, rememberMe) {
    // Store login info in localStorage for demo
    const userData = {
        id: universityId,
        type: userType,
        name: getUserName(universityId, userType),
        email: `${universityId.toLowerCase()}@rungtauniversity.edu`,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(getUserName(universityId, userType))}&background=${getUserColor(userType)}&color=fff`,
        loginTime: new Date().toISOString(),
        remember: rememberMe
    };
    
    localStorage.setItem('campusvent_user', JSON.stringify(userData));
    localStorage.setItem('campusvent_logged_in', 'true');
    
    // Show success message
    showLoginMessage(`Welcome back, ${userData.name}! Redirecting to dashboard...`, 'success');
    
    // Redirect to dashboard after delay
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 2000);
}

function getUserName(universityId, userType) {
    // Generate demo user name based on ID and type
    const names = {
        student: ['Alex Johnson', 'Priya Sharma', 'Rohit Kumar', 'Sneha Patel', 'Amit Singh'],
        faculty: ['Dr. Anjali Mehta', 'Prof. Rajesh Verma', 'Dr. Sanjay Kumar', 'Prof. Neha Reddy'],
        staff: ['Mr. Vikram Singh', 'Ms. Ananya Das', 'Mr. Ramesh Patel', 'Ms. Sunita Roy'],
        alumni: ['Alumni User', 'Former Student', 'Graduate Member']
    };
    
    // Use last 3 digits of ID as index
    const idNum = parseInt(universityId.slice(-3));
    const index = idNum % names[userType].length;
    
    return names[userType][index];
}

function getUserColor(userType) {
    const colors = {
        student: '8B0000',    // Dark Red
        faculty: '1e3a8a',    // Dark Blue
        staff: '10b981',      // Green
        alumni: 'f59e0b'      // Orange
    };
    
    return colors[userType] || '8B0000';
}

function setupUserTypeSelection() {
    const userTypeOptions = document.querySelectorAll('.user-type-option');
    
    userTypeOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all
            userTypeOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked
            this.classList.add('active');
            
            // Update form hint based on selection
            const userType = this.querySelector('input').value;
            updateFormHints(userType);
        });
    });
}

function updateFormHints(userType) {
    const idHint = document.querySelector('#universityId + .form-hint');
    if (idHint) {
        switch(userType) {
            case 'student':
                idHint.textContent = 'Format: RU[Year][Department][Number] (e.g., RU2023CS001)';
                break;
            case 'faculty':
                idHint.textContent = 'Format: RU[Year][Department][FacultyNumber]';
                break;
            case 'staff':
                idHint.textContent = 'Format: RU[Department][StaffNumber]';
                break;
            case 'alumni':
                idHint.textContent = 'Format: RU[GraduationYear][Department][AlumniNumber]';
                break;
        }
    }
}