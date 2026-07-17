export function Header() {
    return `
        <header class="header">
            <div class="container header-container">
                <a href="#" class="logo">Task<span>Flow</span></a>
                <nav class="nav">
                    <ul class="nav-links">
                        <li><a href="#features">Features</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#" class="btn btn-primary">Get Started</a></li>
                    </ul>
                </nav>
                <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    `;
}

// Interactive behavior helper for the header (run after rendering to DOM)
export function initHeaderBehavior() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}