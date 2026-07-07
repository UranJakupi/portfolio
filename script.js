// Dom Element Selections
const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Check if user has a saved preference from a prior session
if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggleBtn.textContent = '🌙'; // Switch icon to moon for dark shift option
}

// Click Event Listener initialization 
themeToggleBtn.addEventListener('click', () => {
    // Toggle class on body element structural hierarchy
    document.body.classList.toggle('light-theme');
    
    // Check current state to save preference locally and swap icon text 
    if (document.body.classList.contains('light-theme')) {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = '🌙';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = '☀️';
    }
});