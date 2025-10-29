// auth.js - Client-side authentication simulation

// Login form validation and simulation
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please fill in all fields.');
        return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate login success (in a real app, this would be a server request)
    alert('Login successful! Redirecting to dashboard...');
    window.location.href = 'dashboard.html';
}

// Signup form validation and simulation
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Password length check
    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return;
    }

    // Confirm password match
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }

    // Simulate signup success
    alert('Signup successful! Please log in.');
    window.location.href = 'login.html';
}

// Attach event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('form[action="#"]');
    if (loginForm && window.location.pathname.includes('login.html')) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const signupForm = document.querySelector('form[action="#"]');
    if (signupForm && window.location.pathname.includes('signup.html')) {
        signupForm.addEventListener('submit', handleSignup);
    }
});
