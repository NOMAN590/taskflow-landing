import { Header, initHeaderBehavior } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { Features } from './components/Features.js';
import { Footer } from './components/Footer.js';

// Render components into the DOM
function renderApp() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        ${Header()}
        <main>
            ${Hero()}
            ${Features()}
        </main>
        ${Footer()}
    `;

    // Initialize interactive scripts
    initHeaderBehavior();
}

document.addEventListener('DOMContentLoaded', renderApp);