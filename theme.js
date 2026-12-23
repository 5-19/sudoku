const themeButton = document.querySelector('#theme');

function setTheme(dark) {
    document.documentElement.classList.toggle('dark-mode', dark);
    themeButton.innerHTML = dark
        ? '<i class="fa-solid fa-lightbulb"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

setTheme(localStorage.getItem('theme') === 'dark');

themeButton.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark-mode');
    setTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});