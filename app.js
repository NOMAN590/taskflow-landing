import { Header, initHeaderBehavior } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { Features } from './components/Features.js';
import { Footer } from './components/Footer.js';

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

    initHeaderBehavior();
}

document.addEventListener('DOMContentLoaded', renderApp);
