export function Features() {
    const featuresData = [
        { title: 'Smart Kanban Boards', desc: 'Drag-and-drop tasks visually to reflect changes across teams instantly.' },
        { title: 'Automated Reminders', desc: 'Sync tasks directly to your calendar of choice and receive Slack pings automatically.' },
        { title: 'Deep Performance Analytics', desc: 'Analyze bottlenecks on beautiful charts directly embedded within your dashboard.' }
    ];

    const cardsHtml = featuresData.map(feature => `
        <div class="feature-card">
            <h3>${feature.title}</h3>
            <p>${feature.desc}</p>
        </div>
    `).join('');

    return `
        <section id="features" class="features">
            <div class="container">
                <div class="section-title">
                    <h2>Everything you need to ship faster</h2>
                    <p>Designed to scale from small hobby projects to global teams.</p>
                </div>
                <div class="features-grid">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;
}